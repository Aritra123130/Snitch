import express from 'express';
import { authenticateSeller } from '../middlewares/auth.middlewares.js';
import { createProduct } from '../controller/product.controller.js';
import { createProductValidator } from '../validator/product.validator.js';
import { getSellerProducts } from '../controller/product.controller.js';
import { authenticateUser } from '../middlewares/auth.middlewares.js';
import { getMe } from '../controller/auth.controller.js';
import multer from 'multer';
import { get } from 'mongoose';
import { getAllProducts } from '../controller/product.controller.js';
import { getProductDetails } from '../controller/product.controller.js';
import { addProductVariant } from '../controller/product.controller.js';
const router = express.Router();



const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // 5 MB
    }
})

router.post('/',authenticateSeller,upload.array('images',7),createProductValidator,createProduct);
router.get('/seller',authenticateSeller,getSellerProducts);
router.get('/',getAllProducts);
router.get('/detail/:id',getProductDetails);
router.post('/:productId/variants',authenticateSeller,upload.array('images',7),addProductVariant);

export default router;

