let mongoose = require("mongoose");

let categorySchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "category name is required"],
            minLength: [3, "category name should be minimum 3 characters"],
            maxLength: [100, "category name should be maximum 100 characters"]
        },

        image: String,

        order: {
            type: Number,
            required: [true, "category order is required"]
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

let categoryModel = mongoose.model("category", categorySchema);

module.exports = categoryModel;