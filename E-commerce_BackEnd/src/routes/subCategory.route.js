import express from 'express';
import {
    getAllSubCategory,
    getSubCategory,
    createSubCategory,
    deleteSubCategory,
    updateSubCategory,
} from "../controllers/subategory.controller.js";

const SubCategoryRouter = express.Router();

SubCategoryRouter.get('/', getAllSubCategory);
SubCategoryRouter.get('/:id', getSubCategory);
SubCategoryRouter.post('/', createSubCategory);
SubCategoryRouter.delete('/:id', deleteSubCategory);
SubCategoryRouter.put('/:id', updateSubCategory);
export default SubCategoryRouter;
