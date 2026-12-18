import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiHeart, FiTruck, FiCheckCircle, FiHeadphones, FiDroplet, FiScissors, FiGift } from 'react-icons/fi';
import './Home.css';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../utils/api';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await productAPI.getFeatured();
        setFeaturedProducts(response.data.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedProducts();
  }, []);

  return (
    <div className="home">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card slide-in-left">
            <FiHeart className="feature-icon" />
            <h3>Aesthetic Design</h3>
            <p>Cute, mini, and beautifully designed products that match your style.</p>
          </div>
          <div className="feature-card slide-in-right">
            <FiTruck className="feature-icon" />
            <h3>Fast Delivery</h3>
            <p>Quick and reliable shipping to your doorstep with care.</p>
          </div>
          <div className="feature-card slide-in-left">
            <FiCheckCircle className="feature-icon" />
            <h3>Quality Products</h3>
            <p>Premium beauty essentials sourced from trusted brands.</p>
          </div>
          <div className="feature-card slide-in-right">
            <FiHeadphones className="feature-icon" />
            <h3>Customer Support</h3>
            <p>24/7 support via WhatsApp and Instagram DM for all your queries.</p>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <h2 className="section-title">Featured Products</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : featuredProducts.length > 0 ? (
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product._id} 
                product={product}
                onAddToCart={(product) => toast.success(`Added ${product.name} to cart!`)}
              />
            ))}
          </div>
        ) : (
          <p className="no-products">No featured products available yet.</p>
        )}
        <div className="view-all">
          <Link to="/products" className="view-all-btn">View All Products</Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          <Link to="/products?category=skincare" className="category-card">
            <FiDroplet className="cat-icon" />
            <p>Skincare</p>
          </Link>
          <Link to="/products?category=makeup" className="category-card">
            <FiHeart className="cat-icon" />
            <p>Makeup</p>
          </Link>
          <Link to="/products?category=haircare" className="category-card">
            <FiScissors className="cat-icon" />
            <p>Haircare</p>
          </Link>
          <Link to="/products?category=fragrances" className="category-card">
            <FiGift className="cat-icon" />
            <p>Fragrances</p>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section scale-up">
        <h2>Ready to Glow?</h2>
        <p>Join thousands of customers who love our products</p>
        <div className="cta-buttons">
          <Link to="/products" className="btn-primary">Shop Now</Link>
          <Link to="/contact" className="btn-secondary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
