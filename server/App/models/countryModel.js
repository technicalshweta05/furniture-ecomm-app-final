let mongoose = require("mongoose");

let countrySchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "country name is required"],
        minLength: [3, "country name should be minimum 3 characters"],
        maxLength: [100, "country name should be maximum 100 characters"]
    },

    order: {
        type: Number,
        required: [true, "country order is required"]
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

let countryModel = mongoose.model("country", countrySchema);

module.exports = countryModel;