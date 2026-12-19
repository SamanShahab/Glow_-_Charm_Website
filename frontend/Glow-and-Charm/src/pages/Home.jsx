import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiTruck, FiHeadphones } from 'react-icons/fi';
import { GiLipstick, GiSparkles } from 'react-icons/gi';
import { MdDiamond, MdAutoAwesome } from 'react-icons/md';
import { FaLeaf, FaArrowRight } from 'react-icons/fa';
import './Home.css';
import img2 from '../assets/img2.jpg';
import img4 from '../assets/img4.jpg';
import img6 from '../assets/img6.jpg';
import img8 from '../assets/img8.jpg';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../utils/api';

const promiseItems = [
  { icon: <MdDiamond />,     title: 'Premium Quality',  desc: 'Sourced from trusted suppliers with strict quality standards.' },
  { icon: <FiTruck />,       title: 'Fast Delivery',    desc: 'Quick & reliable shipping straight to your doorstep.' },
  { icon: <MdAutoAwesome />, title: 'Aesthetic Design', desc: 'Cute, mini, and beautifully crafted for your lifestyle.' },
  { icon: <FiHeadphones />,  title: '24/7 Support',     desc: 'Always here for you via WhatsApp & Instagram DM.' },
  { icon: <FaLeaf />,        title: 'Eco-Conscious',    desc: 'Sustainable practices and eco-friendly packaging.' },
  { icon: <GiLipstick />,    title: 'Exclusive Picks',  desc: "Limited edition collections you won't find anywhere else." },
];

function BrandPromiseSection() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observers = [];
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => card.classList.add('bp-card-visible'), i * 120);
            obs.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      obs.observe(card);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <section className="bp-section">
      <div className="bp-bg-blob bp-blob-1" />
      <div className="bp-bg-blob bp-blob-2" />
      <div className="bp-header">
        <span className="bp-eyebrow">Our Promise to You</span>
        <h2 className="bp-title">The Glow &amp; Charm Difference</h2>
        <div className="bp-title-bar" />
      </div>
      <div className="bp-grid">
        {promiseItems.map((item, i) => (
          <div key={item.title} className="bp-card" ref={el => cardsRef.current[i] = el}>
            <div className="bp-icon-wrap">
              <span className="bp-icon">{item.icon}</span>
              <span className="bp-icon-glow" />
            </div>
            <h3 className="bp-card-title">{item.title}</h3>
            <p className="bp-card-desc">{item.desc}</p>
            <div className="bp-card-line" />
          </div>
        ))}
      </div>
      <div className="bp-marquee-wrap">
        <div className="bp-marquee">
          {[...Array(3)].map((_, ri) => (
            <span key={ri} className="bp-marquee-inner">
              <GiSparkles /> Premium Beauty &nbsp;&nbsp;·&nbsp;&nbsp;
              <GiLipstick /> Aesthetic Picks &nbsp;&nbsp;·&nbsp;&nbsp;
              <MdDiamond /> Top Quality &nbsp;&nbsp;·&nbsp;&nbsp;
              <FaLeaf /> Eco Friendly &nbsp;&nbsp;·&nbsp;&nbsp;
              <FiTruck /> Fast Delivery &nbsp;&nbsp;·&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const categories = [
  { label: 'Lipgloss',        slug: 'lipgloss',    img: img2, tag: 'Glossy Vibes' },
  { label: 'Makeup',          slug: 'makeup',      img: img4, tag: 'Get Glam' },
  { label: 'Tint & Mini Items', slug: 'tints',     img: img6, tag: 'Mini Essentials' },
  { label: 'Fragrances',      slug: 'fragrances',  img: img8, tag: 'Smell Divine' },
];

function ExploreCollections() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observers = [];
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => card.classList.add('ec-card-visible'), i * 150);
            obs.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      obs.observe(card);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <section className="ec-section">
      <div className="ec-blob ec-blob-1" />
      <div className="ec-blob ec-blob-2" />

      <div className="ec-header">
        <span className="ec-eyebrow">Curated For You</span>
        <h2 className="ec-title">Explore Collections</h2>
        <div className="ec-title-bar" />
        <p className="ec-subtitle">Discover our handpicked beauty categories — each one crafted with love.</p>
      </div>

      <div className="ec-grid">
        {categories.map((cat, i) => (
          <Link
            to={`/products?category=${cat.slug}`}
            key={cat.slug}
            className="ec-card"
            ref={el => cardsRef.current[i] = el}
          >
            <div className="ec-img-wrap">
              <img src={cat.img} alt={cat.label} className="ec-img" />
              <div className="ec-overlay" />
            </div>
            <div className="ec-card-body">
              <span className="ec-tag">{cat.tag}</span>
              <h3 className="ec-label">{cat.label}</h3>
              <span className="ec-arrow"><FaArrowRight /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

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
      <HeroSlider />
      <BrandPromiseSection />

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

      {/* Explore Collections */}
      <ExploreCollections />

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
