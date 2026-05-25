import CategoryModel from "../../DB/models/category.model.js";
import asyncHandler from "express-async-handler";
let getCategory = asyncHandler (async function (req, res) {
    const {id} = req.params.id;
    let document =CategoryModel.findById(id);
    if (!document) {
        res.status(404).send('No document with this id');
    }
    return res.status(200).json({data:document});
    }
)
let getAllCategory = asyncHandler (async function (req, res) {
    let filter = {};
    if (req.filterObj) {
        filter = req.filterObj;
    }
            let document = CategoryModel.find();
            if (!document) {
                res.status(404).send('No document with this id');
            }
            return res.status(200).json({data: document});

    }
)
let createCategory=asyncHandler( async (req, res) => {
    let document =CategoryModel.create(req.body);
    return res.status(200).json({data:document});
})
let deleteCategory=asyncHandler( async (req, res) => {

    let document =CategoryModel.findByIdAndDelete(req.params.id);
    if (!document) {
        return res.status(404).send('No document with this id');
    }
    return res.status(200).json({massege:' document is deleted'});
})
let updateCategory=asyncHandler( async (req, res) => {
    let document =CategoryModel.findByIdAndUpdate(req.params.id, req.body,{new:true});
    if (!document) {
        return  res.status(404).json({massege:'No document with this id'});

    }
    return res.status(200).json({data:document});
})
export {
    getCategory,
    getAllCategory,
    createCategory,
    deleteCategory,
    updateCategory,
}
