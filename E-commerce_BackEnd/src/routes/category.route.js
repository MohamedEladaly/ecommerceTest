import express from 'express';
import {
    getAllCategory,
    getCategory,
    createCategory,
    deleteCategory,
    updateCategory,
} from "../controllers/category.controller.js";

const CategoryRouter = express.Router();

CategoryRouter.get('/', getAllCategory);
CategoryRouter.get('/:id', getCategory);
CategoryRouter.post('/', createCategory);
CategoryRouter.delete('/:id', deleteCategory);
CategoryRouter.put('/:id', updateCategory);
export default CategoryRouter;
