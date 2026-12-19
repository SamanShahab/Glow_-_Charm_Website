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
    image: '/src/assets/Cute Mini Bluses.png',
    rating: 4.8,
    featured: true,
  },
  {
    name: 'Mate Lipstick',
    description: 'Smooth matte finish lipstick with rich color payoff. Comfortable wear all day. Available in stunning shades.',
    price: 349,
    category: 'makeup',
    stock: 40,
    image: '/src/assets/Mate Lipstick.png',
    rating: 4.6,
    featured: true,
  },
  {
    name: 'HeartGift Lipstick',
    description: 'Cute heart-shaped lipstick — the perfect gift! Moisturizing formula with a beautiful satin finish.',
    price: 449,
    category: 'makeup',
    stock: 30,
    image: '/src/assets/HeartGift Lipstick.png',
    rating: 4.7,
    featured: true,
  },
  {
    name: 'Lock Mini Tints',
    description: 'Mini lip tints with a natural flush of color. Lightweight, buildable, and perfect for everyday wear.',
    price: 299,
    category: 'tints',
    stock: 50,
    image: '/src/assets/lock mini tints.png',
    rating: 4.5,
    featured: true,
  },
  {
    name: 'Eyeshadow Palette',
    description: 'Stunning 9-shade eyeshadow palette with matte and shimmer finishes. Blendable and long-wearing formula.',
    price: 799,
    category: 'makeup',
    stock: 20,
    image: '/src/assets/Eyeshadow pallete.png',
    rating: 4.9,
    featured: true,
  },
  {
    name: 'J. Perfumes',
    description: 'Luxurious floral fragrance with notes of jasmine, rose, and musk. Long-lasting and elegant.',
    price: 1299,
    category: 'fragrances',
    stock: 15,
    image: '/src/assets/j.perfumes.png',
    rating: 4.8,
    featured: true,
  },
  {
    name: 'Perfumes Bleu',
    description: 'Fresh aquatic fragrance with hints of citrus and ocean breeze. Perfect for daily wear.',
    price: 999,
    category: 'fragrances',
    stock: 18,
    image: '/src/assets/Perfumes Bleu.png',
    rating: 4.6,
    featured: false,
  },
  {
    name: 'Victoria Secret Mist',
    description: 'Iconic body mist with a sweet floral scent. Light and refreshing for all-day freshness.',
    price: 849,
    category: 'fragrances',
    stock: 22,
    image: '/src/assets/Victoria secret.png',
    rating: 4.7,
    featured: false,
  },
  {
    name: 'Makeup Brushes Set',
    description: 'Professional 5-piece makeup brush set. Soft synthetic bristles for flawless blending and application.',
    price: 699,
    category: 'makeup',
    stock: 35,
    image: '/src/assets/brushes.png',
    rating: 4.5,
    featured: false,
  },
  {
    name: 'Premium Brush Collection',
    description: 'Complete 8-piece brush collection for face and eye makeup. Ergonomic handles for easy use.',
    price: 1199,
    category: 'makeup',
    stock: 20,
    image: '/src/assets/brushes2.png',
    rating: 4.6,
    featured: false,
  },
  {
    name: 'Compact Powder',
    description: 'Silky smooth compact powder for a flawless matte finish. Controls shine and sets makeup all day.',
    price: 499,
    category: 'makeup',
    stock: 30,
    image: '/src/assets/powder.png',
    rating: 4.4,
    featured: false,
  },
  {
    name: 'Glossy Lip Gloss',
    description: 'High-shine lip gloss with a plumping effect. Non-sticky formula in beautiful sheer shades.',
    price: 249,
    category: 'lipgloss',
    stock: 60,
    image: '/src/assets/new1.png',
    rating: 4.5,
    featured: false,
  },
  {
    name: 'Mini Lip Gloss Set',
    description: 'Set of 3 mini lip glosses in complementary shades. Perfect for gifting or travel.',
    price: 599,
    category: 'lipgloss',
    stock: 45,
    image: '/src/assets/new2.png',
    rating: 4.7,
    featured: false,
  },
  {
    name: 'Tinted Lip Balm',
    description: 'Nourishing tinted lip balm with SPF protection. Keeps lips soft, hydrated, and beautifully tinted.',
    price: 199,
    category: 'tints',
    stock: 70,
    image: '/src/assets/new3.png',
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
