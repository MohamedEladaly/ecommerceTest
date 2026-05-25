import express from 'express';
import {
    createBrand, deleteBrand,
    getAllBrand,
    getBrand, updateBrand

} from "../controllers/brand.controller.js";

const BrandRouter = express.Router();

BrandRouter.get('/', getAllBrand);
BrandRouter.get('/:id', getBrand);
BrandRouter.post('/', createBrand);
BrandRouter.delete('/:id', deleteBrand);
BrandRouter.put('/:id', updateBrand);
export default BrandRouter;
