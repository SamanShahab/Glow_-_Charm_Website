import express from 'express';
import {
  register,
  login,
  googleAuth,
  getUser,
  getAllUsers,
} from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleAuth);
router.get('/', getAllUsers);
router.get('/:id', getUser);

export default router;
