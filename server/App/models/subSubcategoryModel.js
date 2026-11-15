let mongoose = require("mongoose");

let subSubcategorySchema = mongoose.Schema({

    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        required: [true, "parent category is required"]
    },

    parentName: {
        type: String,
        required: [true, "parent category name is required"]
    },

    subCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subcategory",
        required: [true, "sub category is required"]
    },

    subCategoryName: {
        type: String,
        required: [true, "sub category name is required"]
    },

    name: {
        type: String,
        required: [true, "sub sub category name is required"],
        minLength: [
            3,
            "sub sub category name should be minimum 3 characters"
        ],
        maxLength: [
            100,
            "sub sub category name should be maximum 100 characters"
        ]
    },

    image: {
        type: String
    },

    order: {
        type: Number,
        required: [true, "sub sub category order is required"]
    },

    status: {
        type: Boolean,
        default: true
    },

    date: {
        type: Date,
        default: Date.now
    }

});


let subSubcategoryModel =
    mongoose.model(
        "subsubcategory",
        subSubcategorySchema
    );


module.exports = subSubcategoryModel;