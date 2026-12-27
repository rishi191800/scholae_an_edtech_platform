// importing user schema
const User = require('../models/User');
// importing mailsender for sending email on email so that user can change password
const mailSender = require('../utils/mailSender');
// importing bcrypt for password hashing
const bcrypt = require('bcrypt');
const crypto = require('crypto');
// creating a controller for resetting password using token by sending email
exports.resetPasswordToken = async (req, res) => {
    try {
        // fetching email form req.body
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Please enter your email address."
            });
        }
        // checking if user exits or not using this email
        const userData = await User.findOne({ email });
        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "No account is registered with this email address."
            });
        }

        // creating unique token for resetting password using crypto (built-in node module)
        const token = crypto.randomUUID();
        // now update userDetails and add token and resetPasswordExpires in database (5 minutes)
        const updatedUserData = await User.findOneAndUpdate({ email }, { token: token, resetPasswordExpires: Date.now() + 5 * 60 * 1000 }, { new: true });
        // if updatedUserData not found
        if (!updatedUserData) {
            return res.status(400).json({
                success: false,
                message: "Unable to generate password reset link. Please try again."
            });
        }
        // now generate link to reset password
        const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
        const resetPasswordLink = `${frontendUrl}/update-password/${token}`;
        // send mail along with resetPasswordLink
        const mailResponse = await mailSender(updatedUserData.email, "Reset Your Password through the given link", `Reset Password Link: ${resetPasswordLink}`);
        // console.log("mailResponse is ", mailResponse)
        if (!mailResponse) {
            return res.status(400).json({
                success: false,
                message: "Unable to send mail"
            });
        }
        // all things are done now return response 200
        return res.status(200).json({
            success: true,
            message: "Reset password link has been send to your registered email id",
            data: resetPasswordLink
        });
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error, unable to send reset password token",
            error: error.message
        })
    }
}

// creating a controller for reset password in database
exports.resetPassword = async (req, res) => {
    try {
        // fetching id, password and confirm password form req.body
        const { password, confirmPassword, token } = req.body;
        if (!token || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required.",
            })
        }
        // matching password and confirm password
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password and confirm password do not match."
            });
        }
        // hashing password
        const passwordHashed = await bcrypt.hash(password, 10);
        // if password is unable to hash
        if (!passwordHashed) {
            return res.status(500).json({
                success: false,
                message: "Unable to encrypt password. Please try again."
            });
        }
        // fetching user details and update password in database using token
        const updatedUserData = await User.findOneAndUpdate({ token }, { password: passwordHashed, token: null }, { new: true });
        // if user data unable to update
        if (!updatedUserData) {
            return res.status(400).json({
                success: false,
                message: "Password reset link is invalid or has expired."
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Password has been updated successfully"
        });
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error, unable to reset password",
            error: error.message
        })
    }
}