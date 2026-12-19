import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Cute Mini Blushes',
    description: 'Adorable mini blush set with 4 gorgeous shades. Perfect for on-the-go touch-ups. Highly pigmented and long-lasting.',
    price: 599,
    category: 'makeup',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    rating: 4.8,
    featured: true,
  },
  {
    name: 'Mate Lipstick',
    description: 'Smooth matte finish lipstick with rich color payoff. Comfortable wear all day. Available in stunning shades.',
    price: 349,
    category: 'makeup',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1625093742435-6d63e6f034c2?w=400&h=400&fit=crop',
    rating: 4.6,
    featured: true,
  },
  {
    name: 'HeartGift Lipstick',
    description: 'Cute heart-shaped lipstick — the perfect gift! Moisturizing formula with a beautiful satin finish.',
    price: 449,
    category: 'makeup',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f9a?w=400&h=400&fit=crop',
    rating: 4.7,
    featured: true,
  },
  {
    name: 'Lock Mini Tints',
    description: 'Mini lip tints with a natural flush of color. Lightweight, buildable, and perfect for everyday wear.',
    price: 299,
    category: 'tints',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1599733594230-6b823276d4b5?w=400&h=400&fit=crop',
    rating: 4.5,
    featured: true,
  },
  {
    name: 'Eyeshadow Palette',
    description: 'Stunning 9-shade eyeshadow palette with matte and shimmer finishes. Blendable and long-wearing formula.',
    price: 799,
    category: 'makeup',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop',
    rating: 4.9,
    featured: true,
  },
  {
    name: 'J. Perfumes',
    description: 'Luxurious floral fragrance with notes of jasmine, rose, and musk. Long-lasting and elegant.',
    price: 1299,
    category: 'fragrances',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=400&fit=crop',
    rating: 4.8,
    featured: true,
  },
  {
    name: 'Perfumes Bleu',
    description: 'Fresh aquatic fragrance with hints of citrus and ocean breeze. Perfect for daily wear.',
    price: 999,
    category: 'fragrances',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=400&fit=crop',
    rating: 4.6,
    featured: false,
  },
  {
    name: 'Victoria Secret Mist',
    description: 'Iconic body mist with a sweet floral scent. Light and refreshing for all-day freshness.',
    price: 849,
    category: 'fragrances',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=400&fit=crop',
    rating: 4.7,
    featured: false,
  },
  {
    name: 'Makeup Brushes Set',
    description: 'Professional 5-piece makeup brush set. Soft synthetic bristles for flawless blending and application.',
    price: 699,
    category: 'makeup',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop',
    rating: 4.5,
    featured: false,
  },
  {
    name: 'Premium Brush Collection',
    description: 'Complete 8-piece brush collection for face and eye makeup. Ergonomic handles for easy use.',
    price: 1199,
    category: 'makeup',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=400&fit=crop',
    rating: 4.6,
    featured: false,
  },
  {
    name: 'Compact Powder',
    description: 'Silky smooth compact powder for a flawless matte finish. Controls shine and sets makeup all day.',
    price: 499,
    category: 'makeup',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1583241475880-083f84372725?w=400&h=400&fit=crop',
    rating: 4.4,
    featured: false,
  },
  {
    name: 'Glossy Lip Gloss',
    description: 'High-shine lip gloss with a plumping effect. Non-sticky formula in beautiful sheer shades.',
    price: 249,
    category: 'lipgloss',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1631214524020-3c69b4b74b4b?w=400&h=400&fit=crop',
    rating: 4.5,
    featured: false,
  },
  {
    name: 'Mini Lip Gloss Set',
    description: 'Set of 3 mini lip glosses in complementary shades. Perfect for gifting or travel.',
    price: 599,
    category: 'lipgloss',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop',
    rating: 4.7,
    featured: false,
  },
  {
    name: 'Tinted Lip Balm',
    description: 'Nourishing tinted lip balm with SPF protection. Keeps lips soft, hydrated, and beautifully tinted.',
    price: 199,
    category: 'tints',
    stock: 70,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    rating: 4.3,
    featured: false,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected!');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`${insertedProducts.length} products inserted successfully!`);

    insertedProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category}): Rs.${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
