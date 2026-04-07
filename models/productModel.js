const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        required: true,
        // ref: "Category",
    },
    stock: {
        type: Number,
        required: true,
    },
    // image: {
    //   type: String,
    //   required: false,
    // },
},
{ timestamps: true }

)

const product = mongoose.model("products", productSchema);

module.exports = product;