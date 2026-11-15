const userModel = require("../../models/userModel");
let jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { transporter } = require("../../config/helper");

const saltRounds = 10;

let authController = {

    register: async (req, res) => {

        let insertData = req.body;

        // check email is already exist or not
        let checkEmail = await userModel.findOne({
            email: insertData.email
        });

        if (checkEmail) {
            return res.send({
                status: false,
                message: "email is already exist"
            });
        }

        // check phone is already exist or not
        let checkPhone = await userModel.findOne({
            phone: insertData.phone
        });

        if (checkPhone) {
            return res.send({
                status: false,
                message: "phone is already exist"
            });
        }

        // data insert password hash
        const hash = await bcrypt.hash(
            insertData.password,
            saltRounds
        );

        insertData.password = hash;

        let userRes = await userModel(insertData);

        let insertRes = await userRes.save();

        res.send({
            status: true,
            message: "register api is working",
            data: insertRes
        });
    },


    login: async (req, res) => {

        let { email, password } = req.body;

        // check email is already exist or not
        let checkEmail = await userModel.findOne({
            email: email
        });

        if (checkEmail) {

            let dbPassword = checkEmail.password;

            if (await bcrypt.compare(password, dbPassword)) {

                var token = jwt.sign(
                    {
                        id: checkEmail._id,
                    },
                    process.env.TOKENKEY
                );

                console.log("token", token);

                return res.send({
                    status: true,
                    message: "login api is working",
                    data: checkEmail,
                    token: token
                });

            } else {

                return res.send({
                    status: false,
                    message: "invalid password"
                });
            }

        } else {

            return res.send({
                status: false,
                message: "invalid email"
            });
        }
    },


    forgotPassword: async (req, res) => {
    try {
        const { email } = req.body;

        // Check email in database
        let checkEmail = await userModel.findOne({ email: email });

        if (!checkEmail) {
            return res.send({
                status: false,
                message: "email does not exist"
            });
        }

        const resetUrl = `${process.env.RESET_PASSWORD_URL}${checkEmail._id}`;

        const info = await transporter.sendMail({
            from: "pradeep.9997@gmail.com",
            to: email,
            subject: "Forgot Password",
            text: `You have requested to reset your password. Reset your password using this link: ${resetUrl}`
        });

        console.log("Email sent: " + info.response);
        console.log("Message sent: " + info.messageId);

        return res.send({
            status: true,
            message: "reset link sent to your email"
        });

    } catch (error) {
        console.log(error);

        return res.send({
            status: false,
            message: "email could not be sent",
            error: error.message
        });
    }
},


    resetPassword: async (req, res) => {

        let { id } = req.params;

        let { password, confirmPassword } = req.body;

        if (password !== confirmPassword) {

            return res.send({
                status: false,
                message: "password and confirm password should be same"
            });
        }

        const hash = await bcrypt.hash(
            password,
            saltRounds
        );

        let updateResult = await userModel.updateOne(
            {
                _id: id
            },
            {
                $set: {
                    password: hash
                }
            }
        );

        if (updateResult.matchedCount === 0) {
            return res.send({
                status: false,
                message: "user not found"
            });
        }

        return res.send({
            status: true,
            message: "password reset successfully"
        });
    },


    changePassword: async (req, res) => {
    try {
        const {
            oldPassword,
            newPassword,
            confirmPassword
        } = req.body;

        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).send({
                status: false,
                message: "Please log in again."
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.TOKENKEY
        );

        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(404).send({
                status: false,
                message: "User not found."
            });
        }

        // Check the current password against the database hash
        const passwordMatches = await bcrypt.compare(
            oldPassword,
            user.password
        );

        if (!passwordMatches) {
            return res.send({
                status: false,
                message: "Current password is incorrect."
            });
        }

        if (!newPassword || newPassword.length < 6) {
            return res.send({
                status: false,
                message: "New password must be at least 6 characters."
            });
        }

        if (newPassword !== confirmPassword) {
            return res.send({
                status: false,
                message: "New passwords do not match."
            });
        }

        const hash = await bcrypt.hash(
            newPassword,
            saltRounds
        );

        user.password = hash;
        await user.save();

        return res.send({
            status: true,
            message: "Password changed successfully."
        });

    } catch (error) {
        console.error("Change password error:", error.message);

        return res.status(500).send({
            status: false,
            message: "Unable to change password. Please try again."
        });
    }
},

updateProfile: async (req, res) => {
    try {
        let token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).send({
                status: false,
                message: "Authorization token is required"
            });
        }

        let decoded = jwt.verify(token, process.env.TOKENKEY);
        let { id } = decoded;

        let updateData = {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address
        };

        let updateResult = await userModel.updateOne(
            { _id: id },
            { $set: updateData },
            { runValidators: true }
        );

        if (updateResult.matchedCount === 0) {
            return res.status(404).send({
                status: false,
                message: "User not found"
            });
        }

        let updatedUser = await userModel.findById(id).select("-password");

        return res.send({
            status: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {
        console.log("Update profile error:", error);

        return res.status(400).send({
            status: false,
            message: error.message || "Unable to update profile"
        });
    }
},

};

module.exports = authController;