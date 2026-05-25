import mongoose from 'mongoose';
const CategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        minLength:3,
        maxLength:10,
    },
    image:{
        type: String,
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
const CategoryModel = mongoose.model('Category', CategorySchema);
export default CategoryModel;