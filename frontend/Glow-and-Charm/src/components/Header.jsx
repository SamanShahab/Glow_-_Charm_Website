import './Header.css';
import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export default function Header({ onMenuClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemsCount } = useContext(CartContext);
  const { isLoggedIn, user, logout, isAdmin } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/" className="logo-link">
            <img src="/logo1.png" alt="Glow & Charm" className="logo-image" />
            <span className="logo-fallback">Glow & Charm</span>
          </Link>
        </div>
        
        <button 
          className="menu-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <ul>
            <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link></li>
            <li><Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link></li>
            <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
            
            {isLoggedIn ? (
              <>
                <li><Link to="/cart" onClick={() => setMenuOpen(false)}>Cart {itemsCount > 0 ? `(${itemsCount})` : ''}</Link></li>
                {isAdmin && <li><Link to="/admin" className="admin-btn" onClick={() => setMenuOpen(false)}>📊 Admin Panel</Link></li>}
                {!isAdmin && <li><Link to="/user" className="user-btn" onClick={() => setMenuOpen(false)}>👤 My Account</Link></li>}
                <li>
                  <span className="user-name">{user?.name}</span>
                </li>
                <li>
                  <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <>
                <li><Link to="/cart" onClick={() => setMenuOpen(false)}>Cart {itemsCount > 0 ? `(${itemsCount})` : ''}</Link></li>
                <li><Link to="/login" className="admin-btn" onClick={() => setMenuOpen(false)}>Login</Link></li>
                <li><Link to="/register" className="user-btn" onClick={() => setMenuOpen(false)}>Sign Up</Link></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
