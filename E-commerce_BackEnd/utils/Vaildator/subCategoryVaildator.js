import {check} from "express-validator";
import vaildaterMiddelWare from "../../middelWare/vaildaterMiddelWare.js";
import slugify from "slugify";

const getSubCategoryValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required'),vaildaterMiddelWare
]
const deleteSubCategoryValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required'),vaildaterMiddelWare
]
const updateSubCategoryValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required').custom((val,{req})=>{
        req.body.slug = slugify(val);
        return true;
    }),vaildaterMiddelWare
]
const createSubCategoryValidator =[
    check('name').not().isEmpty().isEmpty()
        .withMessage('name is required')
        .isLength({min:5}).withMessage("is min length")
        .custom((val,{req})=>{
            req.body.slug = slugify(val);
            return true;
        }),check('category')
        .isMongoId().notEmpty().withMessage("the subCategory is must belong to Category")
    ,vaildaterMiddelWare
]
export {
    getSubCategoryValidator,
    deleteSubCategoryValidator,
    createSubCategoryValidator,
    updateSubCategoryValidator,
}