import {check,body} from "express-validator";
import vaildaterMiddelWare from "../../middelWare/vaildaterMiddelWare.js";
import slugify from "slugify";

const getBrandValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required'),vaildaterMiddelWare
]
const deleteBrandValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required'),vaildaterMiddelWare
]
const updateBrandValidator =[
    check('id').not().isEmpty().isMongoId().withMessage('id is required').custom((val,{req})=>{
        req.body.slug = slugify(val);
        return true;
    }),vaildaterMiddelWare
]
const createBrandValidator =[
    check('name').not().isEmpty().isEmpty()
        .withMessage('name is required')
        .isLength({min:5}).withMessage("is min length")
        .custom((val,{req})=>{
            req.body.slug = slugify(val);
            return true;
        })
    ,vaildaterMiddelWare
]
export  {
    createBrandValidator,
    getBrandValidator,
    updateBrandValidator,
    deleteBrandValidator,
}