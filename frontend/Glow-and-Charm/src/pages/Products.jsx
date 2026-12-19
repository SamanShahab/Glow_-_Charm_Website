import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FiGrid, FiDroplet, FiHeart, FiScissors, FiGift, FiShoppingBag } from 'react-icons/fi';
import './Products.css';
import ProductsHeroSlider from '../components/sliders/ProductsHeroSlider';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../utils/api';
import { CartContext } from '../context/CartContext';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { value: 'all', label: 'All Products', icon: <FiGrid className="category-icon" /> },
    { value: 'lipgloss', label: 'Lipgloss', icon: <FiDroplet className="category-icon" /> },
    { value: 'makeup', label: 'Makeup', icon: <FiHeart className="category-icon" /> },
    { value: 'tints', label: 'Tints & Mini Items', icon: <FiScissors className="category-icon" /> },
    { value: 'fragrances', label: 'Fragrances', icon: <FiGift className="category-icon" /> },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAll();
        setProducts(response.data.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm]);

  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} has been added to your cart.`);
  };

  return (
    <div className="products-page">
      <ProductsHeroSlider />

      <div className="products-container">
        {/* Sidebar */}
        <div className="filters-sidebar slide-in-left">
          <div className="filter-section">
            <h3>Search</h3>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-section">
            <h3>Categories</h3>
            <div className="category-filters">
              {categories.map(cat => (
                <button
                  key={cat.value}
                  className={`filter-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.value)}
                >
                  <span className="icon-inline">{cat.icon}{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Quick Stats</h3>
            <div className="stats">
              <div className="stat">
                <span className="stat-label">Total Products</span>
                <span className="stat-value">{filteredProducts.length}</span>
              </div>
              <div className="stat">
                <span className="stat-label">In Stock</span>
                <span className="stat-value">{filteredProducts.filter(p => p.stock > 0).length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-main">
          <div className="results-header">
            <h2>
              {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.value === selectedCategory)?.label}
            </h2>
            <span className="result-count">{filteredProducts.length} items</span>
          </div>

          {loading ? (
            <div className="loading">Loading products...</div>
          ) : filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <FiShoppingBag className="empty-icon" />
              <p>No products found. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
