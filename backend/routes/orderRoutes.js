import express from 'express';
import {
  createOrder,
  getAllOrders,
  getOrder,
  updateOrderStatus,
  deleteOrder,
} from '../controllers/orderController.js';

const router = express.Router();

// Public routes
router.post('/', createOrder);
router.get('/:id', getOrder);

// Admin routes
router.get('/', getAllOrders);
router.put('/:id', updateOrderStatus);
router.delete('/:id', deleteOrder);

export default router;
