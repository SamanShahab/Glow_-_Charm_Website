import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Luxe Blush Palette',
    description: 'A beautiful collection of 5 warm blush shades perfect for all skin tones. Highly pigmented and blendable.',
    price: 599,
    category: 'makeup',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    rating: 4.8,
    featured: true,
  },
  {
    name: 'Hydrating Face Serum',
    description: 'Lightweight hydrating serum with hyaluronic acid. Gives instant glow and keeps skin moisturized all day.',
    price: 799,
    category: 'skincare',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    rating: 4.7,
    featured: true,
  },
  {
    name: 'Matte Liquid Lipstick',
    description: 'Long-lasting matte finish liquid lipstick. Available in 12 gorgeous shades. Water-resistant formula.',
    price: 349,
    category: 'makeup',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1625093742435-6d63e6f034c2?w=400&h=400&fit=crop',
    rating: 4.6,
    featured: false,
  },
  {
    name: 'Nourishing Hair Mask',
    description: 'Deep conditioning hair mask with natural oils. Restores shine and smoothness. Use once a week.',
    price: 499,
    category: 'haircare',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
    rating: 4.5,
    featured: false,
  },
  {
    name: 'Silk Eye Cream',
    description: 'Gentle eye cream to reduce dark circles and puffiness. Perfect for sensitive under-eye area.',
    price: 649,
    category: 'skincare',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop',
    rating: 4.7,
    featured: true,
  },
  {
    name: 'Floral Fragrance Mist',
    description: 'Light floral fragrance mist with notes of rose and jasmine. Perfect for daily use. Travel-friendly size.',
    price: 399,
    category: 'fragrances',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=400&fit=crop',
    rating: 4.4,
    featured: false,
  },
  {
    name: 'Glow-Getter Highlighter',
    description: 'Luminous highlighter that gives a natural, radiant glow. Buildable coverage for all skin tones.',
    price: 449,
    category: 'makeup',
    stock: 28,
    image: 'https://images.unsplash.com/photo-1583241475880-083f84372725?w=400&h=400&fit=crop',
    rating: 4.6,
    featured: true,
  },
  {
    name: 'Cleansing Oil',
    description: 'Gentle oil cleanser that removes makeup and impurities. Non-comedogenic and suitable for all skin types.',
    price: 549,
    category: 'skincare',
    stock: 32,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop',
    rating: 4.5,
    featured: false,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected!');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`${insertedProducts.length} products inserted successfully!`);

    console.log('\nSample Products:');
    insertedProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category}): ₹${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
