import mongoose from 'mongoose';
const SubCategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        minLength:3,
        maxLength:10,
    },category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true,
    },
    slug: {
        type: String,
        lowercase: true,
    },
},{
    timestamps: true,
    versionKey: false,
})
const SubCategoryModel = mongoose.model('SubCategory', SubCategorySchema);
export default SubCategoryModel;