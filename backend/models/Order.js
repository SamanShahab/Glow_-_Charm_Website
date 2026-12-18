import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Please add customer name'],
    },
    customerEmail: {
      type: String,
      required: [true, 'Please add customer email'],
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    customerPhone: {
      type: String,
      required: [true, 'Please add customer phone'],
    },
    products: [
      {
        productId: mongoose.Schema.Types.ObjectId,
        productName: String,
        quantity: Number,
        price: Number,
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'cancelled'],
      default: 'pending',
    },
    orderNote: String,
    shippingAddress: String,
    paymentMethod: {
      type: String,
      enum: ['Cash on Delivery', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'Wallet'],
      default: 'Cash on Delivery',
    },
    shippingMethod: {
      type: String,
      enum: ['Standard', 'Express'],
      default: 'Standard',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model('Order', orderSchema);

export default Order;
