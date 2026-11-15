let express = require("express");
let authRoutes = express.Router(); //api create
const multer = require("multer");
const authController = require("../../controllers/web/authController");

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "./uploads/users");
    },

    filename: function(req, file, cb) {
        cb(null, Date.now() + "_" + file.originalname);
    }
});

const upload = multer({
    storage: storage
});

authRoutes.post(
    "/register",
    upload.single("image"),
    authController.register
);

authRoutes.post(
    "/login",
    authController.login
);

authRoutes.post(
    "/forgot-password",
    authController.forgotPassword
);

authRoutes.post(
    "/reset-password/:id",
    authController.resetPassword
);

authRoutes.post(
    "/change-password",
    authController.changePassword
);

authRoutes.post(
    "/update-profile",
    upload.single("image"),
    authController.updateProfile
);

module.exports = authRoutes;