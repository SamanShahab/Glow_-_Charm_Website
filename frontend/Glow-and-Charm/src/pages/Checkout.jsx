import { useContext, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Checkout.css';
import { orderAPI } from '../utils/api';
import { CartContext } from '../context/CartContext';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    shippingAddress: '',
    paymentMethod: 'Cash on Delivery',
    shippingMethod: 'Standard',
    orderNote: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const shipping = cartTotal > 500 ? 0 : cart.length > 0 ? 50 : 0;
  const taxes = Number((cartTotal * 0.05).toFixed(2));
  const orderTotal = Number((cartTotal + shipping + taxes).toFixed(2));

  const products = useMemo(
    () => cart.map((item) => ({
      productId: item._id,
      productName: item.name,
      quantity: item.quantity,
      price: item.price,
    })),
    [cart]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone || !formData.shippingAddress) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = {
        ...formData,
        products,
        totalAmount: orderTotal,
        status: 'pending',
      };
      const response = await orderAPI.create(payload);
      const orderId = response.data.data._id;
      clearCart();
      navigate(`/order-confirmation/${orderId}`, { state: { order: response.data.data } });
    } catch (submitError) {
      console.error('Checkout failed:', submitError);
      setError('Unable to complete your order right now. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <div className="checkout-empty-card scale-up">
          <h2>Your cart is empty</h2>
          <p>Add some mini beauty treasures before checkout.</p>
          <Link to="/products" className="primary-btn">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header fade-in-down">
        <h1>Secure Checkout</h1>
        <p>Enter your details, choose a payment option, and complete your order.</p>
      </div>

      <div className="checkout-grid scale-up">
        <section className="checkout-form-card">
          <h2>Billing & Shipping</h2>
          {error && <div className="form-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="customerName" value={formData.customerName} onChange={handleChange} required />
            </label>
            <label>
              Email Address
              <input type="email" name="customerEmail" value={formData.customerEmail} onChange={handleChange} required />
            </label>
            <label>
              Phone Number
              <input type="tel" name="customerPhone" value={formData.customerPhone} onChange={handleChange} required />
            </label>
            <label>
              Shipping Address
              <textarea name="shippingAddress" value={formData.shippingAddress} onChange={handleChange} rows="4" required />
            </label>
            <label>
              Payment Method
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                <option>Cash on Delivery</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>UPI</option>
                <option>Net Banking</option>
                <option>Wallet</option>
              </select>
            </label>
            <label>
              Shipping Method
              <select name="shippingMethod" value={formData.shippingMethod} onChange={handleChange}>
                <option value="Standard">Standard Shipping</option>
                <option value="Express">Express Shipping</option>
              </select>
            </label>
            <label>
              Order Notes
              <textarea name="orderNote" value={formData.orderNote} onChange={handleChange} rows="3" placeholder="Add a gift note or delivery preference." />
            </label>
            <button type="submit" className="submit-order-btn" disabled={loading}>
              {loading ? 'Placing order...' : `Place Order - Rs. ${orderTotal.toFixed(2)}`}
            </button>
          </form>
        </section>

        <aside className="checkout-summary-card">
          <div className="summary-top">
            <h2>Order Summary</h2>
            <p>{cart.length} cute products selected</p>
          </div>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item._id} className="summary-item">
                <span>{item.name} x {item.quantity}</span>
                <strong>Rs. {(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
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
            <span>Estimated Tax</span>
            <span>Rs. {taxes.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>Rs. {orderTotal.toFixed(2)}</span>
          </div>
          <div className="payment-info">
            <h4>Payment methods accepted</h4>
            <p>Credit / Debit / UPI / Wallet / Cash on Delivery</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
