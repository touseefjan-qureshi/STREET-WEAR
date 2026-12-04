import mongoose from "mongoose";


const imageSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },

    alt: {
        type: String,
        default: ""
    },

    isPrimary: {
        type: Boolean,
        default: false
    }
});



const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    slug: {
        type: String,
        required: true,
        unique: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    currency: {
        type: String,
        default: "PKR"
    },
    images: {
    type: [imageSchema],
    required: true
},
category: {
    type: String,
    required: true,
    trim: true
},
sizes: {
    type: [String],
    default: []
},
colors: {
    type: [String],
    default: []
},
stock: {
    type: Number,
    default: 0,
    min: 0
},
});
const Product = mongoose.model("Product", productSchema);

export default Product;