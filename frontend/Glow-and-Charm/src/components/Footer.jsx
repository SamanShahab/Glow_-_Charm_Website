import './Footer.css';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Glow & Charm by MAHIS</h3>
          <p>Your ultimate destination for cute, mini, and aesthetic beauty essentials.</p>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer"><FiFacebook className="icon-inline" /> Facebook</a>
            <a href="#" target="_blank" rel="noopener noreferrer"><FiInstagram className="icon-inline" /> Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer"><FiTwitter className="icon-inline" /> Twitter</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/admin">Admin</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p><FiMail className="icon-inline" /> Email: hello@glowandcharm.com</p>
          <p><FiPhone className="icon-inline" /> WhatsApp: +1 (555) 123-4567</p>
          <p><FiMapPin className="icon-inline" /> Location: City, Country</p>
        </div>

        <div className="footer-section">
          <h4>Newsletter</h4>
          <p>Subscribe to get special offers and updates!</p>
          <div className="newsletter">
            <input type="email" placeholder="Your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Glow & Charm by MAHIS. All rights reserved.</p>
      </div>
    </footer>
  );
}
