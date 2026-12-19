import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cart.css';
import CartHeroSlider from '../components/sliders/CartHeroSlider';
import { CartContext } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, itemsCount } = useContext(CartContext);
  const navigate = useNavigate();

  const shipping = cartTotal > 500 ? 0 : cart.length > 0 ? 50 : 0;
  const taxes = Number((cartTotal * 0.05).toFixed(2));
  const orderTotal = Number((cartTotal + shipping + taxes).toFixed(2));

  return (
    <div className="cart-page">
      <CartHeroSlider />

      {cart.length === 0 ? (
        <div className="empty-cart-card scale-up">
          <span>🛒</span>
          <h2>Your cart is empty</h2>
          <p>Explore our mini cosmetics collection and add your favorites.</p>
          <Link to="/products" className="primary-btn">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-content scale-up">
          <div className="cart-items">
            <div className="cart-heading">
              <div>Product</div>
              <div>Qty</div>
              <div>Price</div>
              <div>Total</div>
            </div>
            {cart.map((item) => (
              <div key={item._id} className="cart-item-card">
                <div className="product-details">
                  <img src={item.image || 'https://via.placeholder.com/120'} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.category}</p>
                  </div>
                </div>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(event) => updateQuantity(item._id, Number(event.target.value) || 1)}
                  />
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                </div>
                <div className="price-cell">Rs. {item.price.toFixed(2)}</div>
                <div className="total-cell">Rs. {(item.price * item.quantity).toFixed(2)}</div>
                <button className="remove-item" onClick={() => removeFromCart(item._id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <div className="summary-card">
              <h3>Summary</h3>
              <div className="summary-row">
                <span>Items</span>
                <span>{itemsCount}</span>
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `Rs. ${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax (5%)</span>
                <span>Rs. {taxes.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>Rs. {orderTotal.toFixed(2)}</span>
              </div>
              <button className="checkout-btn" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
