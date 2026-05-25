import CategoryModel from "../../DB/models/category.model.js";
import asyncHandler from "express-async-handler"
import productModel from "../../DB/models/product.model.js";
let getProduct = asyncHandler (async function (req, res) {
        const {id} = req.params.id;
        let document =productModel.findById(id);
        if (!document) {
            res.status(404).send('No document with this id');
        }
        return res.status(200).json({data:document});
    }
)
let getAllProduct = asyncHandler (async function (req, res) {
    let filter = {};
    if (req.filterObj) {
        filter = req.filterObj;
    }
    let document = productModel.find();
    if (!document) {
        res.status(404).send('No document with this id');
    }
    return res.status(200).json({data: document});

})
let createProduct=asyncHandler( async (req, res) => {

    let document =productModel.create(req.body);
    return res.status(200).json({data:document});
})
let deleteProduct=asyncHandler( async (req, res) => {
    let document =productModel.findByIdAndDelete(req.params.id);
    if (!document) {
        return res.status(404).send('No document with this id');
    }
    return res.status(200).json({massege:' document is deleted'});
})
let updateProduct=asyncHandler( async (req, res) => {
    let document =productModel.findByIdAndUpdate(req.params.id, req.body,{new:true});
    if (!document) {
        return  res.status(404).json({massege:'No document with this id'});

    }
    return res.status(200).json({data:document});
})
export {
   getAllProduct,
    getProduct,
    createProduct,
    deleteProduct,
    updateProduct,
}
