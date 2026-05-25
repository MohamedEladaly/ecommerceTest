import CategoryModel from "../../DB/models/category.model.js";
import asyncHandler from "express-async-handler";
import supCategoryModel from "../../DB/models/supCategory.model.js";
let getSubCategory = asyncHandler (async function (req, res) {
    const {id} = req.params.id;
    let document =supCategoryModel.findById(id);
    if (!document) {
        res.status(404).send('No document with this id');
    }
    return res.status(200).json({data:document});
    }
)
let getAllSubCategory = asyncHandler (async function (req, res) {
    let filter = {};
    if (req.filterObj) {
        filter = req.filterObj;
    }
        let document = supCategoryModel.find();
        if (!document) {
            res.status(404).send('No document with this id');
        }
        return res.status(200).json({data: document});

    }
)
let createSubCategory=asyncHandler( async (req, res) => {

    let document =supCategoryModel.create(req.body);
    return res.status(200).json({data:document});
})
let deleteSubCategory=asyncHandler( async (req, res) => {
    let document =CategoryModel.findByIdAndDelete(req.params.id);
    if (!document) {
        return res.status(404).send('No document with this id');
    }
    return res.status(200).json({massege:' document is deleted'});
})
let updateSubCategory=asyncHandler( async (req, res) => {
    let document =supCategoryModel.findByIdAndUpdate(req.params.id, req.body,{new:true});
    if (!document) {
        return  res.status(404).json({massege:'No document with this id'});

    }
    return res.status(200).json({data:document});
})
export {
    getSubCategory
    ,getAllSubCategory
    , createSubCategory
    , deleteSubCategory
    , updateSubCategory

}
