let mongoose = require("mongoose");

let whyChooseUsSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "why choose us title is required"],
            minLength: [
                3,
                "why choose us title should be minimum 3 characters"
            ],
            maxLength: [
                100,
                "why choose us title should be maximum 100 characters"
            ]
        },

        image: {
            type: String,
            required: [true, "why choose us image is required"]
        },

        description: {
            type: String,
            required: [true, "why choose us description is required"]
        },

        order: {
            type: Number,
            required: [true, "why choose us order is required"]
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

let whyChooseUsModel = mongoose.model(
    "whychooseus",
    whyChooseUsSchema
);

module.exports = whyChooseUsModel;