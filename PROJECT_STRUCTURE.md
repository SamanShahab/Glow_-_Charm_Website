# 📁 Project Structure Overview

## Complete Directory Tree

```
Glow-and-Charm-Project/
├── 📄 README.md                          # Full project documentation
├── 📄 QUICKSTART.md                      # Quick setup guide
├── 📄 .gitignore                         # Git ignore rules
│
├── 📦 backend/
│   ├── config/
│   │   └── database.js                   # MongoDB connection setup
│   │
│   ├── controllers/
│   │   ├── productController.js          # Product CRUD logic
│   │   └── orderController.js            # Order management logic
│   │
│   ├── models/
│   │   ├── Product.js                    # Product schema
│   │   └── Order.js                      # Order schema
│   │
│   ├── routes/
│   │   ├── productRoutes.js              # Product API endpoints
│   │   └── orderRoutes.js                # Order API endpoints
│   │
│   ├── server.js                         # Express server main file
│   ├── seed.js                           # Database seeder script
│   ├── .env                              # Environment variables (NOT in git)
│   ├── .env.example                      # Example env file
│   └── package.json                      # Backend dependencies
│
└── 📱 frontend/
    └── Glow-and-Charm/
        ├── src/
        │   ├── components/
        │   │   ├── Header.jsx             # Navigation header
        │   │   ├── Header.css
        │   │   ├── Footer.jsx             # Footer component
        │   │   ├── Footer.css
        │   │   ├── ProductCard.jsx        # Reusable product card
        │   │   └── ProductCard.css
        │   │
        │   ├── pages/
        │   │   ├── Home.jsx               # Home page with hero banner
        │   │   ├── Home.css
        │   │   ├── Products.jsx           # Products catalog page
        │   │   ├── Products.css
        │   │   ├── About.jsx              # About us page
        │   │   ├── About.css
        │   │   ├── Contact.jsx            # Contact & order page
        │   │   ├── Contact.css
        │   │   ├── admin/
        │   │   │   ├── AdminPanel.jsx     # Admin dashboard
        │   │   │   └── AdminPanel.css
        │   │   └── user/
        │   │       ├── UserPanel.jsx      # User account page
        │   │       └── UserPanel.css
        │   │
        │   ├── styles/
        │   │   └── global.css             # Global styles & animations
        │   │
        │   ├── utils/
        │   │   └── api.js                 # Axios API calls
        │   │
        │   ├── App.jsx                    # Main app component
        │   ├── App.css
        │   ├── main.jsx                   # React entry point
        │   ├── index.css                  # Base styles
        │   │
        │   ├── assets/
        │   ├── public/
        │   │
        │   ├── vite.config.js             # Vite configuration
        │   ├── eslint.config.js           # ESLint configuration
        │   ├── index.html                 # HTML entry point
        │   ├── package.json               # Frontend dependencies
        │   └── README.md                  # Frontend specific docs
```

## 🔧 Key Technologies

### Backend Stack
```
Node.js + Express.js
└── API Server
    ├── MongoDB (Database)
    ├── Mongoose (ODM)
    ├── CORS (Cross-origin)
    ├── dotenv (Config)
    ├── JWT (Authentication)
    └── Bcryptjs (Password hashing)
```

### Frontend Stack
```
React 19.2.5
├── React Router DOM (Navigation)
├── Axios (HTTP Client)
├── Vite (Build tool)
├── CSS3 (Styling)
│   ├── Animations
│   ├── Transitions
│   └── Media Queries
└── JavaScript ES6+
```

## 📊 Database Schema

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: String (enum),
  image: String (URL),
  stock: Number,
  rating: Number,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  products: [
    {
      productId: ObjectId,
      productName: String,
      quantity: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  status: String (enum),
  orderNote: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 CSS Architecture

### Global Styles (global.css)
- Color palette definitions
- Animations (@keyframes)
- Utility classes
- Responsive breakpoints

### Component Styles
Each component has its own CSS file following BEM convention:
- `.component-name` - Main block
- `.component-name--modifier` - Modifier
- `.component-name__element` - Element

## 🔌 API Architecture

### Products Endpoints
```
GET    /api/products                 # Get all products
GET    /api/products/:id             # Get single product
GET    /api/products/category/:cat   # Get by category
GET    /api/products/featured        # Get featured
POST   /api/products                 # Create (Admin)
PUT    /api/products/:id             # Update (Admin)
DELETE /api/products/:id             # Delete (Admin)
```

### Orders Endpoints
```
GET    /api/orders                   # Get all orders (Admin)
GET    /api/orders/:id               # Get order by ID
POST   /api/orders                   # Create order
PUT    /api/orders/:id               # Update status (Admin)
DELETE /api/orders/:id               # Delete order (Admin)
```

## 🚀 Component Hierarchy

```
App
├── Header
│   └── Navigation
├── Main (Routes)
│   ├── Home
│   │   ├── HeroBanner
│   │   ├── Features
│   │   ├── ProductGrid
│   │   │   └── ProductCard (x)
│   │   ├── Categories
│   │   └── CTA
│   ├── Products
│   │   ├── Sidebar (Filters)
│   │   └── ProductGrid
│   │       └── ProductCard (x)
│   ├── About
│   │   ├── Story
│   │   ├── Mission/Vision
│   │   ├── Team
│   │   └── Stats
│   ├── Contact
│   │   ├── ContactInfo
│   │   ├── ContactForm
│   │   └── FAQ
│   ├── AdminPanel
│   │   ├── ProductForm
│   │   ├── ProductTable
│   │   └── OrderTable
│   └── UserPanel
│       ├── ProductBrowser
│       ├── ShoppingCart
│       └── OrderHistory
└── Footer
```

## 🎯 State Management

### Frontend (React Hooks)
- `useState` - Local component state
- `useEffect` - Side effects & API calls
- `useSearchParams` - URL parameters
- Local Storage - Shopping cart persistence

### Backend (MongoDB)
- Direct database queries via Mongoose
- Controllers manage business logic
- Routes handle HTTP requests

## 🔐 Security Features

- CORS enabled for frontend
- dotenv for secure config
- Input validation with Zod
- JWT ready for authentication
- Bcryptjs for password hashing

## 📱 Responsive Design

### Breakpoints
```css
Desktop:  1024px and above
Tablet:   768px - 1023px
Mobile:   Below 768px
```

### Mobile-First Approach
- Base styles for mobile
- Media queries for larger screens
- Flexible grid layouts
- Touch-friendly buttons (min 44px)

## 🎨 Color System

```
Primary:   #f5b4d1 (Blush Pink)
Secondary: #e8c8a0 (Nude Tone)
Accent:    #d4a574 (Gold)
Dark:      #333333 (Dark Text)
Light:     #fafaf9 (Light BG)
```

## ✨ Animation System

### Built-in Animations
- `fadeInUp` - Fade up animation
- `fadeInDown` - Fade down animation
- `slideInLeft` - Slide from left
- `slideInRight` - Slide from right
- `scaleUp` - Scale up animation
- `glow` - Glow effect
- `float` - Floating animation

## 📦 Deployment Checklist

- [ ] Update MongoDB URI to production
- [ ] Set NODE_ENV to production
- [ ] Generate strong JWT_SECRET
- [ ] Set up CORS for production domain
- [ ] Build frontend (`npm run build`)
- [ ] Deploy frontend dist folder
- [ ] Deploy backend to hosting
- [ ] Update API base URL in frontend
- [ ] Setup CI/CD pipeline
- [ ] Configure domain & SSL

## 📊 Performance Metrics

- Fast animations (300ms transitions)
- Lazy loading ready
- Optimized image sizes
- CSS minification
- JavaScript bundling with Vite

## 🧪 Testing (Future)

- Unit tests with Jest
- Component tests with React Testing Library
- API tests with Postman
- E2E tests with Cypress

---

**Project built with modern best practices ✨**
