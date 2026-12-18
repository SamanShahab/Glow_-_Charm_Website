# Glow & Charm by MAHIS - E-Commerce Website

A modern, fully responsive single-page e-commerce website for a girls-led beauty brand built with React, Node.js, Express, and MongoDB.

## 🎨 Features

### Frontend Features
- **Home Page** - Beautiful hero banner with featured products and category showcase
- **Products Page** - Browse all products with category filtering and search functionality
- **About Us** - Brand story, mission, vision, and team information
- **Contact Page** - Contact form and FAQ section with WhatsApp integration
- **Admin Panel** - Manage products (add, edit, delete) and orders
- **User Panel** - Browse products, manage shopping cart, view order history
- **Modern Design** - Aesthetic pink & gold color palette with smooth animations
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Beautiful fade-in, slide, scale, and float animations
- **CRUD Operations** - Complete product and order management

### Backend Features
- **RESTful API** - Clean and organized API endpoints
- **Product Management** - Create, Read, Update, Delete products
- **Order Management** - Handle customer orders and track status
- **MongoDB Integration** - Flexible NoSQL database
- **CORS Enabled** - Cross-origin requests support
- **Error Handling** - Comprehensive error management

## 🛠️ Tech Stack

**Frontend:**
- React 19.2.5
- React Router DOM 7.0.0
- Axios 1.7.8
- Vite 8.0.10
- CSS3 (with animations and transitions)

**Backend:**
- Node.js
- Express.js 5.2.1
- MongoDB 9.5.0
- Mongoose
- JWT for authentication
- Bcryptjs for password hashing

## 📁 Project Structure

```
Glow-and-Charm-Project/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── models/
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── frontend/
    └── Glow-and-Charm/
        ├── src/
        │   ├── components/
        │   │   ├── Header.jsx
        │   │   ├── Header.css
        │   │   ├── Footer.jsx
        │   │   ├── Footer.css
        │   │   ├── ProductCard.jsx
        │   │   └── ProductCard.css
        │   ├── pages/
        │   │   ├── Home.jsx & Home.css
        │   │   ├── Products.jsx & Products.css
        │   │   ├── About.jsx & About.css
        │   │   ├── Contact.jsx & Contact.css
        │   │   ├── admin/AdminPanel.jsx & AdminPanel.css
        │   │   └── user/UserPanel.jsx & UserPanel.css
        │   ├── styles/
        │   │   └── global.css
        │   ├── utils/
        │   │   └── api.js
        │   ├── App.jsx
        │   ├── App.css
        │   ├── main.jsx
        │   └── index.css
        └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Account (MongoDB Atlas or local MongoDB)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Glow-and-Charm-Project
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file in the backend directory:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/glow-charm
   PORT=5000
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random
   NODE_ENV=development
   ```

   Replace `username`, `password`, and `cluster` with your MongoDB Atlas credentials.

3. **Setup Frontend**
   ```bash
   cd frontend/Glow-and-Charm
   npm install
   ```

### Running the Application

**Start Backend Server:**
```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

**Start Frontend Development Server:**
```bash
cd frontend/Glow-and-Charm
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📚 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/featured` - Get featured products
- `POST /api/products` - Create new product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id` - Update order status (Admin)
- `DELETE /api/orders/:id` - Delete order (Admin)

## 🎨 Design Features

### Color Palette
- **Blush Pink**: #f5b4d1
- **Nude Tone**: #e8c8a0
- **Gold Accent**: #d4a574
- **Dark Text**: #333333

### Animations
- Fade In/Out
- Slide Left/Right
- Scale Up
- Float (infinite)
- Glow (infinite)
- Smooth Transitions

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (below 768px)

## 🔧 Database Schema

### Product Schema
- `name` - Product name
- `description` - Product description
- `price` - Product price
- `category` - skincare, makeup, haircare, fragrances, other
- `image` - Product image URL
- `stock` - Quantity in stock
- `rating` - Product rating
- `featured` - Is featured product
- `createdAt` - Creation timestamp

### Order Schema
- `customerName` - Customer full name
- `customerEmail` - Customer email
- `customerPhone` - Customer phone
- `products` - Array of ordered products
- `totalAmount` - Total order amount
- `status` - pending, processing, completed, cancelled
- `orderNote` - Additional notes
- `createdAt` - Order timestamp

## 🚀 Future Enhancements

- User authentication and login system
- Payment gateway integration (Stripe, Razorpay)
- Wishlist functionality
- Product reviews and ratings
- Email notifications
- Inventory management
- Analytics dashboard
- Social media integration
- Live chat support

## 📝 Admin Credentials

Currently, there's no authentication implemented. To access the admin panel, simply navigate to `/admin`.

To implement authentication in the future, add login functionality to protect admin routes.

## 📦 Building for Production

**Build Frontend:**
```bash
cd frontend/Glow-and-Charm
npm run build
```

**Deploy:**
- Frontend: Deploy the `dist` folder to Netlify, Vercel, or similar
- Backend: Deploy to Render, Railway, or similar platforms

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ✨ Credits

Built with ❤️ by the Glow & Charm team for a modern, beautiful e-commerce experience.

## 📞 Support

For support, please contact:
- Email: hello@glowandcharm.com
- WhatsApp: +1 (555) 123-4567
- Instagram: @glowandcharm_mahis

---

**Enjoy building with Glow & Charm! ✨💄**
