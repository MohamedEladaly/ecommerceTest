import express from 'express';
import {
    createProduct, deleteProduct,
    getAllProduct, getProduct, updateProduct

} from "../controllers/product.controller.js";

const ProductRouter = express.Router();

ProductRouter.get('/', getAllProduct);
ProductRouter.get('/:id', getProduct);
ProductRouter.post('/', createProduct);
ProductRouter.delete('/:id', deleteProduct);
ProductRouter.put('/:id', updateProduct);
export default ProductRouter;
