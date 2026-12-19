import { useEffect, useState } from 'react';
import './AdminPanel.css';
import { productAPI, orderAPI } from '../../utils/api';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'lipgloss',
    stock: '',
    image: '',
    featured: false,
    available: true,
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchOrders();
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

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          image: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await productAPI.update(editingId, formData);
        alert('Product updated successfully!');
      } else {
        await productAPI.create(formData);
        alert('Product added successfully!');
      }
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'lipgloss',
        stock: '',
        image: '',
        featured: false,
        available: true,
      });
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product');
    }
  };

  const handleEditProduct = (product) => {
    setFormData(product);
    setEditingId(product._id);
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        alert('Product deleted successfully!');
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product');
      }
    }
  };

  const handleUpdateOrderStatus = async (id, newStatus) => {
    try {
      await orderAPI.updateStatus(id, newStatus);
      alert('Order status updated!');
      fetchOrders();
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading Admin Panel...</div>;
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="admin-header-bg" />
        <div className="admin-header-content">
          <div className="admin-header-left">
            <span className="admin-header-eyebrow">Glow &amp; Charm by MAHIS</span>
            <h1 className="admin-header-title">Admin Dashboard</h1>
            <p className="admin-header-sub">Manage your products, orders and store settings</p>
          </div>
          <div className="admin-header-stats">
            <div className="admin-hs-item">
              <span className="admin-hs-num">{products.length}</span>
              <span className="admin-hs-label">Products</span>
            </div>
            <div className="admin-hs-divider" />
            <div className="admin-hs-item">
              <span className="admin-hs-num">{orders.length}</span>
              <span className="admin-hs-label">Orders</span>
            </div>
            <div className="admin-hs-divider" />
            <div className="admin-hs-item">
              <span className="admin-hs-num">{orders.filter(o => o.status === 'pending').length}</span>
              <span className="admin-hs-label">Pending</span>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-container">
        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            📦 Products ({products.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            🛒 Orders ({orders.length})
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="tab-content scale-up">
            <div className="admin-section">
              <h2>Add/Edit Product</h2>
              <form onSubmit={handleAddProduct} className="admin-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Product Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                    >
                      <option value="lipgloss">Lipgloss</option>
                      <option value="makeup">Makeup</option>
                      <option value="tints">Tints & Mini Items</option>
                      <option value="fragrances">Fragrances</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Price (Rs) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity *</label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Image URL</label>
                    <input
                      type="text"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="https://... or select file below"
                    />
                  </div>
                  <div className="form-group">
                    <label>Or Browse Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group checkbox">
                    <label>
                      <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleInputChange}
                      />
                      Featured Product
                    </label>
                  </div>
                  <div className="form-group checkbox">
                    <label>
                      <input
                        type="checkbox"
                        name="available"
                        checked={formData.available}
                        onChange={handleInputChange}
                      />
                      Available
                    </label>
                  </div>
                </div>

                <button type="submit" className="submit-btn">
                  {editingId ? '✏️ Update Product' : '➕ Add Product'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => {
                      setEditingId(null);
                      setFormData({
                        name: '',
                        description: '',
                        price: '',
                        category: 'lipgloss',
                        stock: '',
                        image: '',
                        featured: false,
                        available: true,
                      });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>

            {/* Products Table */}
            <div className="admin-section">
              <h2>Product List</h2>
              {products.length > 0 ? (
                <div className="products-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Available</th>
                        <th>Featured</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product._id}>
                          <td>{product.name}</td>
                          <td>
                            <span className="category-badge">{product.category}</span>
                          </td>
                          <td>Rs. {product.price}</td>
                          <td>{product.stock}</td>
                          <td>{product.available ? '✅' : '❌'}</td>
                          <td>{product.featured ? '⭐' : '✗'}</td>
                          <td>
                            <button
                              className="action-btn edit"
                              onClick={() => handleEditProduct(product)}
                            >
                              ✏️ Edit
                            </button>
                            <button
                              className="action-btn delete"
                              onClick={() => handleDeleteProduct(product._id)}
                            >
                              🗑️ Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="no-data">No products found</p>
              )}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="tab-content scale-up">
            <div className="admin-section">
              <h2>Order Management</h2>
              {orders.length > 0 ? (
                <div className="orders-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order._id}>
                          <td>{order.customerName}</td>
                          <td>{order.customerEmail}</td>
                          <td>{order.customerPhone}</td>
                          <td>Rs. {order.totalAmount}</td>
                          <td>
                            <select
                              value={order.status}
                              onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                              className="status-select"
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td>
                            <button className="action-btn view">👁️ View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="no-data">No orders found</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
