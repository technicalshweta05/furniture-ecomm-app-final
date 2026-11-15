let mongoose = require("mongoose");

let sliderSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "slider title is required"],
            minLength: [
                3,
                "slider title should be minimum 3 characters"
            ],
            maxLength: [
                100,
                "slider title should be maximum 100 characters"
            ]
        },

        image: {
            type: String,
            required: [true, "slider image is required"]
        },

        order: {
            type: Number,
            required: [true, "slider order is required"]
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

let sliderModel = mongoose.model(
    "slider",
    sliderSchema
);

module.exports = sliderModel;