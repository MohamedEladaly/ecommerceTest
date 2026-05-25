import CategoryModel from "../../DB/models/category.model.js";
import asyncHandler from "express-async-handler";
import brandModel from "../../DB/models/brand.model.js";
let getBrand = asyncHandler (async function (req, res) {
    const {id} = req.params.id;
    let document =brandModel.findById(id);
    if (!document) {
        res.status(404).send('No document with this id');
    }
    return res.status(200).json({data:document});
    }
)
let getAllBrand = asyncHandler (async function (req, res) {
    let filter = {};
    if (req.filterObj) {
        filter = req.filterObj;
    }
    let document = brandModel.find();
    if (!document) {
        res.status(404).send('No document with this id');
    }
    return res.status(200).json({data: document});

})
let createBrand=asyncHandler( async (req, res) => {

    let document =brandModel.create(req.body);
    return res.status(200).json({data:document});
})
let deleteBrand=asyncHandler( async (req, res) => {
    let document =brandModel.findByIdAndDelete(req.params.id);
    if (!document) {
        return res.status(404).send('No document with this id');
    }
    return res.status(200).json({massege:' document is deleted'});
})
let updateBrand=asyncHandler( async (req, res) => {
    let document =brandModel.findByIdAndUpdate(req.params.id, req.body,{new:true});
    if (!document) {
        return  res.status(404).json({massege:'No document with this id'});

    }
    return res.status(200).json({data:document});
})
export {
    getBrand,
    getAllBrand,
    createBrand,
    deleteBrand,
    updateBrand,
}
