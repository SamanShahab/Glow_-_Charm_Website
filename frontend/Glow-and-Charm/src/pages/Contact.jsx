import { useState } from 'react';
import { toast } from 'react-toastify';
import { FiMail, FiPhone, FiInstagram, FiMapPin, FiCheckCircle, FiFacebook, FiTwitter, FiMessageCircle } from 'react-icons/fi';
import './Contact.css';
import ContactHeroSlider from '../components/sliders/ContactHeroSlider';
import { orderAPI } from '../utils/api';

export default function Contact() {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    orderNote: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await orderAPI.create({
        ...formData,
        products: [],
        totalAmount: 0,
        status: 'pending'
      });
      setSubmitted(true);
      toast.success('Thank you! Your inquiry has been sent.');
      setFormData({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        orderNote: '',
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      toast.error('Error submitting inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <ContactHeroSlider />

      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info-section slide-in-left">
          <h2>Contact Information</h2>
          
          <div className="contact-card">
            <FiMail className="contact-icon" />
            <h3>Email</h3>
            <p>hello@glowandcharm.com</p>
            <p className="subtitle">We'll respond within 24 hours</p>
          </div>

          <div className="contact-card">
            <FiPhone className="contact-icon" />
            <h3>WhatsApp</h3>
            <p>+1 (555) 123-4567</p>
            <p className="subtitle">Chat with us instantly</p>
          </div>

          <div className="contact-card">
            <FiInstagram className="contact-icon" />
            <h3>Instagram</h3>
            <p>@glowandcharm_mahis</p>
            <p className="subtitle">Follow us for updates & special offers</p>
          </div>

          <div className="contact-card">
            <FiMapPin className="contact-icon" />
            <h3>Location</h3>
            <p>Beauty City, Country</p>
            <p className="subtitle">Visit us or place an order online</p>
          </div>

          {/* Social Links */}
          <div className="social-section">
            <h3>Follow Us</h3>
            <div className="social-buttons">
              <a href="#" className="social-btn fb"><FiFacebook /></a>
              <a href="#" className="social-btn insta"><FiInstagram /></a>
              <a href="#" className="social-btn twitter"><FiTwitter /></a>
              <a href="#" className="social-btn whatsapp"><FiMessageCircle /></a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section slide-in-right">
          <h2>Send us a Message</h2>
          
          {submitted && (
            <div className="success-message scale-up">
              <FiCheckCircle className="icon-inline" />
              <p>Thank you! We've received your message and will get back to you soon!</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="customerEmail"
                value={formData.customerEmail}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="orderNote"
                value={formData.orderNote}
                onChange={handleChange}
                placeholder="Tell us more about your inquiry..."
                rows="6"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message 💌'}
            </button>
          </form>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item scale-up">
            <h4>How do I place an order?</h4>
            <p>You can browse our products on the website and place orders through WhatsApp or Instagram DM. We also accept contact inquiries for custom orders.</p>
          </div>
          <div className="faq-item scale-up">
            <h4>What are the shipping charges?</h4>
            <p>Shipping is free for orders above a certain amount. For smaller orders, nominal shipping charges apply based on your location.</p>
          </div>
          <div className="faq-item scale-up">
            <h4>How long does delivery take?</h4>
            <p>Deliveries typically take 3-5 business days after order confirmation. We'll keep you updated on the status.</p>
          </div>
          <div className="faq-item scale-up">
            <h4>Can I return or exchange products?</h4>
            <p>Yes! We offer returns and exchanges within 7 days of delivery. Products must be in original condition with packaging.</p>
          </div>
          <div className="faq-item scale-up">
            <h4>Do you offer bulk orders?</h4>
            <p>Absolutely! For bulk orders and corporate gifting, please contact us directly for special pricing.</p>
          </div>
          <div className="faq-item scale-up">
            <h4>Are your products eco-friendly?</h4>
            <p>We're committed to sustainability. Many of our products feature eco-friendly packaging and sustainable sourcing.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
