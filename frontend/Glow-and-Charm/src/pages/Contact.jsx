import { useState, useRef, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiMail, FiPhone, FiInstagram, FiMapPin, FiCheckCircle, FiFacebook, FiTwitter, FiMessageCircle, FiChevronDown, FiStar } from 'react-icons/fi';
import './Contact.css';
import ContactHeroSlider from '../components/sliders/ContactHeroSlider';
import { orderAPI } from '../utils/api';

const faqs = [
  { q: 'How do I place an order?',          a: 'Browse our products and place orders through WhatsApp or Instagram DM. We also accept contact inquiries for custom orders.' },
  { q: 'What are the shipping charges?',     a: 'Shipping is free for orders above a certain amount. For smaller orders, nominal charges apply based on your location.' },
  { q: 'How long does delivery take?',       a: 'Deliveries typically take 3-5 business days after order confirmation. We will keep you updated on the status.' },
  { q: 'Can I return or exchange products?', a: 'Yes! We offer returns and exchanges within 7 days of delivery. Products must be in original condition with packaging.' },
  { q: 'Do you offer bulk orders?',          a: 'Absolutely! For bulk orders and corporate gifting, please contact us directly for special pricing.' },
  { q: 'Are your products eco-friendly?',    a: 'We are committed to sustainability. Many of our products feature eco-friendly packaging and sustainable sourcing.' },
];

const testimonials = [
  { initials: 'AK', name: 'Ayesha Khan',    location: 'Karachi',    text: 'Absolutely love the mini skincare set! The packaging is so aesthetic and the products actually work. Will definitely order again!',          stars: 5 },
  { initials: 'SR', name: 'Sara Raza',      location: 'Lahore',     text: 'Got the lip gloss collection as a gift and I am obsessed. The colors are so pretty and long-lasting. Glow & Charm never disappoints!',      stars: 5 },
  { initials: 'MF', name: 'Maha Farooq',   location: 'Islamabad',  text: 'Fast delivery and beautiful packaging. The fragrance I ordered smells divine. Highly recommend to every beauty lover out there!',           stars: 5 },
  { initials: 'ZN', name: 'Zara Noor',     location: 'Rawalpindi', text: 'The quality is premium and prices are so reasonable. I love how cute and mini everything is. My whole skincare routine is now from MAHIS!',  stars: 5 },
];

function FaqTestimonialSection() {
  const [openIdx, setOpenIdx] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.tst-card');
    if (!items) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const i = entry.target.dataset.i;
          setTimeout(() => entry.target.classList.add('ct-visible'), i * 100);
          obs.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    items.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="ct-wrapper" ref={sectionRef}>

      {/* FAQ Accordion */}
      <section className="faq-acc-section">
        <div className="ct-header">
          <span className="ct-eyebrow">Got Questions?</span>
          <h2 className="ct-title">Frequently Asked Questions</h2>
          <div className="ct-divider" />
        </div>
        <div className="faq-acc-list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq-acc-item${openIdx === i ? ' faq-acc-open' : ''}`}
            >
              <button
                className="faq-acc-q"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span>{faq.q}</span>
                <FiChevronDown className="faq-acc-chevron" />
              </button>
              <div className="faq-acc-body">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="tst-section">
        <div className="ct-header">
          <span className="ct-eyebrow">Happy Customers</span>
          <h2 className="ct-title">What Our Customers Say</h2>
          <div className="ct-divider" />
        </div>
        <div className="tst-grid">
          {testimonials.map((t, i) => (
            <div className="tst-card" key={t.name} data-i={i + faqs.length}>
              <div className="tst-stars">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <FiStar key={si} className="tst-star" />
                ))}
              </div>
              <p className="tst-text">&ldquo;{t.text}&rdquo;</p>
              <div className="tst-top">
                <div className="tst-avatar">{t.initials}</div>
                <div>
                  <p className="tst-name">{t.name}</p>
                  <span className="tst-role">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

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
        <div className="contact-info-section">
          <span className="ci-eyebrow">Get In Touch</span>
          <h2 className="ci-title">Contact Information</h2>
          <div className="ci-divider" />
          <p className="ci-subtitle">We'd love to hear from you. Reach out through any of the channels below.</p>

          <div className="ci-cards">
            <div className="ci-card">
              <div className="ci-icon-wrap"><FiMail /></div>
              <div>
                <h4>Email Us</h4>
                <p>hello@glowandcharm.com</p>
                <span>We'll respond within 24 hours</span>
              </div>
            </div>
            <div className="ci-card">
              <div className="ci-icon-wrap"><FiPhone /></div>
              <div>
                <h4>WhatsApp</h4>
                <p>+1 (555) 123-4567</p>
                <span>Chat with us instantly</span>
              </div>
            </div>
            <div className="ci-card">
              <div className="ci-icon-wrap"><FiInstagram /></div>
              <div>
                <h4>Instagram</h4>
                <p>@glowandcharm_mahis</p>
                <span>Follow us for updates &amp; offers</span>
              </div>
            </div>
            <div className="ci-card">
              <div className="ci-icon-wrap"><FiMapPin /></div>
              <div>
                <h4>Location</h4>
                <p>Beauty City, Country</p>
                <span>Visit us or order online</span>
              </div>
            </div>
          </div>

          <div className="ci-social">
            <p className="ci-social-label">Follow Us</p>
            <div className="ci-social-row">
              <a href="#" className="ci-soc-btn ci-fb"><FiFacebook /></a>
              <a href="#" className="ci-soc-btn ci-insta"><FiInstagram /></a>
              <a href="#" className="ci-soc-btn ci-tw"><FiTwitter /></a>
              <a href="#" className="ci-soc-btn ci-wa"><FiMessageCircle /></a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <span className="ci-eyebrow">Drop a Message</span>
          <h2 className="ci-title">Send us a Message</h2>
          <div className="ci-divider" />

          {submitted && (
            <div className="success-message scale-up">
              <FiCheckCircle className="icon-inline" />
              <p>Thank you! We've received your message and will get back to you soon!</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" name="customerName" value={formData.customerName} onChange={handleChange} placeholder="Your full name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="customerEmail" value={formData.customerEmail} onChange={handleChange} placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input type="tel" id="phone" name="customerPhone" value={formData.customerPhone} onChange={handleChange} placeholder="+1 (555) 123-4567" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="orderNote" value={formData.orderNote} onChange={handleChange} placeholder="Tell us more about your inquiry..." rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>

      {/* FAQ + Testimonials */}
      <FaqTestimonialSection />
    </div>
  );
}
