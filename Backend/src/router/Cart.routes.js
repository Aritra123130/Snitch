import express from 'express';
import { authenticateUser } from '../middlewares/auth.middlewares.js';
import { validateAddToCart,validateIncrementCartItemQuantity } from '../validator/cart.valdator.js';
import {addToCart,getCart,incrementCartItemQuantity} from '../controller/Cart.controller.js';
const router= express.Router();
router.post(
    '/add/:productId',
    authenticateUser,
    validateAddToCart,
    addToCart
);

router.post(
    '/add/:productId/:variantId',
    authenticateUser,
    validateAddToCart,
    addToCart
);
router.get('/',authenticateUser,getCart);

router.patch(
  '/increment/:productId',
  authenticateUser,
  validateIncrementCartItemQuantity,
  incrementCartItemQuantity
);

router.patch(
  '/increment/:productId/:variantId',
  authenticateUser,
  validateIncrementCartItemQuantity,
  incrementCartItemQuantity
);

export default router;