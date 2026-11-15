let express = require("express");
const authController=require("../../controllers/admin/authController");
let authRoutes = express.Router() //Api create

authRoutes.post('/register', authController.register)
authRoutes.post('/login', authController.login)
authRoutes.post('/change-password', authController.changePassword)
authRoutes.post('/forgot-password', authController.forgotPassword)
authRoutes.post('/reset-password', authController.resetPassword)
authRoutes.post('/update-profile', authController.updateProfile)
