let mongoose = require("mongoose");

let testimonialSchema = mongoose.Schema({

    name: {
        type: String,
        required: [true, "testimonial name is required"],
        minLength: [3, "testimonial name should be minimum 3 characters"],
        maxLength: [100, "testimonial name should be maximum 100 characters"]
    },

    designation: {
        type: String,
        required: [true, "testimonial designation is required"],
        minLength: [2, "testimonial designation is required"],
        maxLength: [100, "testimonial designation should be maximum 100 characters"]
    },

    rating: {
        type: Number,
        required: [true, "testimonial rating is required"],
        min: [1, "rating should be minimum 1"],
        max: [5, "rating should be maximum 5"]
    },

    order: {
        type: Number,
        required: [true, "testimonial order is required"]
    },

    message: {
        type: String,
        required: [true, "testimonial message is required"]
    },

    image: {
        type: String,
        required: [true, "testimonial image is required"]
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

let testimonialModel =
    mongoose.model(
        "testimonial",
        testimonialSchema
    );

module.exports = testimonialModel;