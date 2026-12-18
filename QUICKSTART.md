# 🚀 Quick Start Guide - Glow & Charm by MAHIS

## ⚡ 5-Minute Setup

### Step 1: Setup MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Replace in `.env` file with your credentials

### Step 2: Configure Environment

#### Backend (.env file)

```
MONGO_URI=mongodb+srv://username:password@cluster-name.mongodb.net/glow-charm
PORT=5000
JWT_SECRET=your_secret_key_here_make_it_really_long_and_random
NODE_ENV=development
```

### Step 3: Install Dependencies

```bash
# Frontend
cd frontend/Glow-and-Charm
npm install

# Backend
cd ../../backend
npm install
```

### Step 4: Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

You should see: `Server is running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend/Glow-and-Charm
npm run dev
```

You should see: `Local:   http://localhost:5173/`

### Step 5: Seed Sample Data (Optional)

```bash
cd backend
npm run seed
```

This will add 8 sample products to your database.

## 🌐 Access the Website

- **Home**: http://localhost:5173
- **Products**: http://localhost:5173/products
- **About**: http://localhost:5173/about
- **Contact**: http://localhost:5173/contact
- **Admin Panel**: http://localhost:5173/admin
- **User Panel**: http://localhost:5173/user

## 📦 API Testing with Postman

### Create a Product (Admin)
```
POST http://localhost:5000/api/products
Content-Type: application/json

{
  "name": "Test Product",
  "description": "This is a test product",
  "price": 999,
  "category": "skincare",
  "stock": 10,
  "featured": true
}
```

### Get All Products
```
GET http://localhost:5000/api/products
```

### Update Product
```
PUT http://localhost:5000/api/products/{PRODUCT_ID}
Content-Type: application/json

{
  "price": 1099,
  "stock": 15
}
```

### Delete Product
```
DELETE http://localhost:5000/api/products/{PRODUCT_ID}
```

### Create an Order
```
POST http://localhost:5000/api/orders
Content-Type: application/json

{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "+1234567890",
  "products": [],
  "totalAmount": 500,
  "orderNote": "Please deliver ASAP"
}
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Error
- Check your internet connection
- Verify MongoDB URI in .env file
- Ensure IP is whitelisted in MongoDB Atlas

### Frontend Not Loading
- Clear browser cache
- Check if frontend server is running (Terminal 2)
- Open browser console to check for errors

### API Not Responding
- Check if backend server is running (Terminal 1)
- Check if MongoDB is connected
- Look for errors in terminal

## 📝 Default Sample Products

When you run `npm run seed`, you'll get:
1. Luxe Blush Palette (₹599)
2. Hydrating Face Serum (₹799)
3. Matte Liquid Lipstick (₹349)
4. Nourishing Hair Mask (₹499)
5. Silk Eye Cream (₹649)
6. Floral Fragrance Mist (₹399)
7. Glow-Getter Highlighter (₹449)
8. Cleansing Oil (₹549)

## 🎯 Next Steps

1. **Add Authentication**
   - Implement JWT login system
   - Protect admin routes

2. **Payment Integration**
   - Add Stripe or Razorpay
   - Complete checkout flow

3. **Email Notifications**
   - Send order confirmations
   - Reset password emails

4. **Deploy**
   - Frontend: Vercel or Netlify
   - Backend: Railway or Render

## 🚀 Production Build

```bash
# Frontend
cd frontend/Glow-and-Charm
npm run build

# Upload 'dist' folder to hosting
```

## 📞 Support

Need help? Check:
- README.md for full documentation
- Backend console for errors
- Browser DevTools for frontend issues

---

**Happy coding! ✨💄**
