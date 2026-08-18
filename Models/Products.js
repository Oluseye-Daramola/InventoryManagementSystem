const mongose = require("mongoose");

const productSchema = new mongose.Schema({
    name: {
        type: String,
        trim: true,
        required: true,
    },
    size: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        trim: true,     
        required: true,
    },
    quantity: {
        type: Number,
        trim: true,
        required: true,
    },
    description: {
        type: String,
        trim: true,
        required: true,
    },
    timestamps: true, // Date created and updated automatically
});
const Product = mongose.model("Product", productSchema);
export default Product;