import './ProductCard.css';
import { FiStar, FiShoppingBag } from 'react-icons/fi';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card scale-up">
      <div className="product-image">
        <img 
          src={product.image || 'https://via.placeholder.com/300x300?text=' + encodeURIComponent(product.name)} 
          alt={product.name}
        />
        {product.featured && (
          <span className="featured-badge"><FiStar className="icon-inline" /> Featured</span>
        )}
        <span className="stock-badge">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
      </div>
      
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="description">{product.description.substring(0, 60)}...</p>
        
        <div className="product-details">
          <span className="category">{product.category}</span>
          <span className="rating">⭐ {product.rating}/5</span>
        </div>

        <div className="product-footer">
          <div className="price">
            <span className="currency">₹</span>
            <span className="amount">{product.price}</span>
          </div>
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? <><FiShoppingBag className="icon-inline" /> Add to Cart</> : 'Sold Out'}
          </button>
        </div>
      </div>
    </div>
  );
}
