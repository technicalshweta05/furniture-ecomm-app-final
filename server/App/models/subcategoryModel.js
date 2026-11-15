let mongoose = require("mongoose");

let subcategorySchema = mongoose.Schema(
    {
        parentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "category",
            required: [true, "parent category is required"]
        },

        parentName: {
            type: String,
            required: [true, "parent category name is required"]
        },

        name: {
            type: String,
            required: [true, "sub category name is required"],
            minLength: [3, "sub category name should be minimum 3 characters"],
            maxLength: [100, "sub category name should be maximum 100 characters"]
        },

        image: String,

        order: {
            type: Number,
            required: [true, "sub category order is required"]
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

let subcategoryModel = mongoose.model(
    "subcategory",
    subcategorySchema
);

module.exports = subcategoryModel;