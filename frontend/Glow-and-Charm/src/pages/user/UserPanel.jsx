import { useEffect, useState } from 'react';
import './UserPanel.css';
import { productAPI, orderAPI } from '../../utils/api';
import ProductCard from '../../components/ProductCard';

export default function UserPanel() {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    fetchOrders();
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll();
      setProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await orderAPI.getAll();
      setOrders(response.data.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item._id === product._id);
      const updatedCart = existingItem
        ? prev.map(item =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...product, quantity: 1 }];
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      alert(`${product.name} added to cart!`);
      return updatedCart;
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart(prev => {
      const updatedCart = prev.filter(item => item._id !== productId);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart(prev => {
      const updatedCart = prev.map(item =>
        item._id === productId ? { ...item, quantity } : item
      );
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (loading) {
    return <div className="user-loading">Loading User Panel...</div>;
  }

  return (
    <div className="user-panel">
      <div className="user-header">
        <div className="user-header-bg" />
        <div className="user-header-content">
          <div className="user-header-left">
            <span className="user-header-eyebrow">Glow &amp; Charm by MAHIS</span>
            <h1 className="user-header-title">My Account</h1>
            <p className="user-header-sub">Browse products, manage your cart and track your orders</p>
          </div>
          <div className="user-header-stats">
            <div className="user-hs-item">
              <span className="user-hs-num">{products.length}</span>
              <span className="user-hs-label">Products</span>
            </div>
            <div className="user-hs-divider" />
            <div className="user-hs-item">
              <span className="user-hs-num">{cart.length}</span>
              <span className="user-hs-label">In Cart</span>
            </div>
            <div className="user-hs-divider" />
            <div className="user-hs-item">
              <span className="user-hs-num">{orders.length}</span>
              <span className="user-hs-label">Orders</span>
            </div>
          </div>
        </div>
      </div>

      <div className="user-container">
        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            🛍️ Products
          </button>
          <button
            className={`tab-btn ${activeTab === 'cart' ? 'active' : ''}`}
            onClick={() => setActiveTab('cart')}
          >
            🛒 My Cart ({cart.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            📦 My Orders ({orders.length})
          </button>
        </div>
      
        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="tab-content scale-up">
            <div className="user-section">
              <h2>Browse Products</h2>
              {products.length > 0 ? (
                <div className="products-grid">
                  {products.map(product => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              ) : (
                <p className="no-data">No products available</p>
              )}
            </div>
          </div>
        )}

        {/* Cart Tab */}
        {activeTab === 'cart' && (
          <div className="tab-content scale-up">
            <div className="user-section">
              <h2>My Shopping Cart</h2>
              {cart.length > 0 ? (
                <div className="cart-layout">
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item._id} className="cart-item">
                        <div className="item-image">
                          <img
                            src={item.image || 'https://via.placeholder.com/100'}
                            alt={item.name}
                          />
                        </div>
                        <div className="item-details">
                          <h4>{item.name}</h4>
                          <p className="category">{item.category}</p>
                          <p className="price">Rs. {item.price}</p>
                        </div>
                        <div className="item-quantity">
                          <button
                            onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                          >
                            −
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleUpdateQuantity(item._id, parseInt(e.target.value) || 1)}
                            min="1"
                          />
                          <button
                            onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <div className="item-total">
                          Rs. {(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                          className="remove-btn"
                          onClick={() => handleRemoveFromCart(item._id)}
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="cart-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                      <span>Subtotal</span>
                      <span>Rs. {cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                      <span>Shipping</span>
                      <span>Rs. {cartTotal > 500 ? '0.00' : '50.00'}</span>
                    </div>
                    <div className="summary-row">
                      <span>Tax (5%)</span>
                      <span>Rs. {(cartTotal * 0.05).toFixed(2)}</span>
                    </div>
                    <div className="summary-row total">
                      <span>Total</span>
                      <span>Rs. {(cartTotal + (cartTotal > 500 ? 0 : 50) + (cartTotal * 0.05)).toFixed(2)}</span>
                    </div>
                    <button className="checkout-btn">Proceed to Order</button>
                  </div>
                </div>
              ) : (
                <div className="empty-cart">
                  <span>🛒</span>
                  <p>Your cart is empty</p>
                  <p>Start shopping to add items to your cart!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="tab-content scale-up">
            <div className="user-section">
              <h2>My Orders</h2>
              {orders.length > 0 ? (
                <div className="orders-grid">
                  {orders.map(order => (
                    <div key={order._id} className="order-card">
                      <div className="order-header">
                        <span className="order-id">Order #{order._id.substring(0, 8).toUpperCase()}</span>
                        <span className={`order-status status-${order.status}`}>
                          {order.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="order-details">
                        <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                        <p><strong>Total:</strong> Rs. {order.totalAmount}</p>
                        <p><strong>Email:</strong> {order.customerEmail}</p>
                        <p><strong>Phone:</strong> {order.customerPhone}</p>
                      </div>
                      {order.orderNote && (
                        <div className="order-note">
                          <strong>Note:</strong> {order.orderNote}
                        </div>
                      )}
                      <button className="view-details-btn">View Details</button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-orders">
                  <span>📦</span>
                  <p>You haven't placed any orders yet</p>
                  <p>Start shopping to place your first order!</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
