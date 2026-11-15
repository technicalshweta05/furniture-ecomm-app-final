let mongoose = require("mongoose");

let productSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "product name is required"],
            minLength: [3, "product name should be minimum 3 characters"],
            maxLength: [100, "product name should be maximum 100 characters"]
        },

        parent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "category",
            required: [true, "product parent category is required"]
        },

        subCategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "subcategory",
            required: [true, "product sub category is required"]
        },

        subSubCategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "subsubcategory",
            required: [true, "product sub sub category is required"]
        },

        material: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "material",
                required: true
            }
        ],

        color: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "color",
                required: true
            }
        ],

        productType: {
            type: String,
            required: [true, "product type is required"],
            enum: ["Featured", "New Arrivals", "Onsale"]
        },

        bestSelling: {
            type: Boolean,
            default: true
        },

        actualPrice: {
            type: Number,
            required: [true, "product actual price is required"]
        },

        salePrice: {
            type: Number,
            required: [true, "product sale price is required"]
        },

        stocks: {
            type: Number,
            required: [true, "product stocks is required"]
        },

        order: {
            type: Number,
            required: [true, "product order is required"]
        },

        description: {
            type: String,
            required: [true, "product description is required"]
        },

        image: {
            type: String,
            required: [true, "product image is required"]
        },

        backImage: {
            type: String,
            required: [true, "product back image is required"]
        },

        galleryImages: {
            type: Array,
            required: [true, "product gallery images are required"]
        },

        status: {
            type: Boolean,
            default: true
        },

        date: {
            type: Date,
            default: Date.now
        }
    }
);

let productModel = mongoose.model("product", productSchema);

module.exports = productModel;