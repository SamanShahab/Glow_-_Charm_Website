import { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import './OrderConfirmation.css';
import { orderAPI } from '../utils/api';

export default function OrderConfirmation() {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!order);

  useEffect(() => {
    if (!order) {
      const fetchOrder = async () => {
        try {
          const response = await orderAPI.getById(id);
          setOrder(response.data.data);
        } catch (error) {
          console.error('Unable to fetch order details:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchOrder();
    }
  }, [id, order]);

  if (loading) {
    return <div className="order-loading">Loading order details...</div>;
  }

  if (!order) {
    return (
      <div className="order-missing">
        <h2>Order not found</h2>
        <p>We were unable to locate your order. Please return to the shop and try again.</p>
        <Link to="/products" className="primary-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="order-confirmation-page">
      <div className="confirmation-card scale-up">
        <div className="confirmation-header">
          <h1>Thank you for your order!</h1>
          <p>Your payment method: <strong>{order.paymentMethod}</strong></p>
          <span className={`status-badge status-${order.status}`}>{order.status.toUpperCase()}</span>
        </div>

        <div className="confirmation-details">
          <div>
            <h3>Order Number</h3>
            <p>#{order._id.substring(0, 8).toUpperCase()}</p>
          </div>
          <div>
            <h3>Customer</h3>
            <p>{order.customerName}</p>
            <p>{order.customerEmail}</p>
            <p>{order.customerPhone}</p>
          </div>
          <div>
            <h3>Shipping</h3>
            <p>{order.shippingAddress || 'Not provided'}</p>
          </div>
        </div>

        <div className="order-items">
          <h3>Items in your order</h3>
          {order.products.map((item) => (
            <div key={item.productId} className="order-item">
              <span>{item.productName} × {item.quantity}</span>
              <strong>Rs. {(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <div>
            <span>Total Paid</span>
            <strong>Rs. {order.totalAmount.toFixed(2)}</strong>
          </div>
          <div>
            <span>Shipping Method</span>
            <strong>{order.shippingMethod || 'Standard'}</strong>
          </div>
        </div>

        <Link to="/products" className="primary-btn continue-shopping">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
