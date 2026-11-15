const mongoose = require("mongoose");

let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "user name is required"],
        minLength: [3, "user name should be minimum 3 characters"],
        maxLength: [100, "user name should be maximum 100 characters"]
    },

    email: {
        type: String,
        required: [true, "user email is required"],
        unique: true,
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  "Please enter a valid email address"
        ]
    },

    phone: {
        type: String,
        required: [true, "user phone is required"],
        unique: true,
        match: [
            /^[0-9]{10}$/,
            "Please enter a valid 10-digit phone number"
        ]
    },

    address: {
        type: String,
        required: [true, "user address is required"],
        minLength: [10, "user address should be minimum 10 characters"],
        maxLength: [200, "user address should be maximum 200 characters"]
    },

    image: {
        type: String,
        default: "default.png"
    },

    password: {
        type: String,
        required: [true, "user password is required"],
        minLength: [6, "user password should be minimum 6 characters"]
    }
});

let userModel = mongoose.model("user", userSchema);

module.exports = userModel;