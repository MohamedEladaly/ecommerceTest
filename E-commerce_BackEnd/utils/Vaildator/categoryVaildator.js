import {check,body} from "express-validator";
import vaildaterMiddelWare from "../../middelWare/vaildaterMiddelWare.js";
import slugify from "slugify";

const getCategoryValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required'),vaildaterMiddelWare
]
const deleteCategoryValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required'),vaildaterMiddelWare
]
const updateCategoryValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required').custom((val,{req})=>{
        req.body.slug = slugify(val);
        return true;
    }),vaildaterMiddelWare
]
const createCategoryValidator =[
    check('name').not().isEmpty().isEmpty()
        .withMessage('name is required')
        .isLength({min:5}).withMessage("is min length")
        .custom((val,{req})=>{
            req.body.slug = slugify(val);
                    return true;
        })
    ,vaildaterMiddelWare
]
export {
    vaildaterMiddelWare,
    updateCategoryValidator,
    deleteCategoryValidator,
    createCategoryValidator,
}