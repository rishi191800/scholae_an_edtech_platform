// importing User schema 
const User = require('../models/User');
// import otp-generator for generating otp 
const otpGenerator = require('otp-generator');
// import otp schema
const OTP = require('../models/OTP');
// importing bcrypt for hashing password
const bcrypt = require('bcrypt');
// importing jwt for authentication and authorization
const jwt = require('jsonwebtoken');
// importing user profile schema
const Profile = require('../models/Profile');
// importing mailSender to send email
const mailSender = require('../utils/mailSender');
// importing admin settings schema
const AdminSettings = require('../models/AdminSettings');

// Creating a controller for send OTP
exports.sendOTP = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Please enter your email address."
            });
        }
        const userDetails = await User.findOne({ email: email });
        if (userDetails) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists. Please log in instead.",
            });
        };

        // generate otp 
        const otp = otpGenerator.generate(6, {
            digits: true,
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
        });
        // console.log("otp generated ", otp);
        // checking otp is unique or not in database
        const otpData = await OTP.findOne({ otp: otp });
        if (otpData) {
            return res.status(401).json({
                success: false,
                message: "OTP is not unique please try again after new minutes"
            });
        }

        // creating otp data for saving in database only for 5 mins
        const otpPayload = { email, otp };
        // creating an entry in database
        const newOTPData = await OTP.create(otpPayload);
        // console.log("Otp entry created in db ", newOTPData);
        if (!newOTPData) {
            return res.status(500).json({
                success: false,
                message: "Unable to save otp in database"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Otp generated and saved successfully in db",
            data: otp
        });

    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to send Otp error in send otp constroller",
            error: error.message
        })
    }
}


// Creating a controller for sign up
exports.signUp = async (req, res) => {
    try {
        // fetching all details of user
        const { firstName, lastName, email, accountType, password, confirmPassword, otp } = req.body;
        // if anyone of the required fields are not provided
        if (!firstName || !lastName || !email || !accountType || !password || !confirmPassword || !otp) {
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            });
        }
        // block student sign-ups while platform maintenance mode is active
        if (accountType === "Student") {
            const settings = await AdminSettings.getSettings();
            if (settings.maintenanceMode) {
                return res.status(503).json({
                    success: false,
                    message: "Student sign-up is temporarily disabled due to maintenance mode",
                });
            }
        }
        // if password and confirm password is not matching
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password and confirm password do not match."
            });
        }
        // checking if user already registered
        const userData = await User.findOne({ email: email });
        if (userData) {
            return res.status(409).json({
                success: false,
                message: "An account with this email is already registered. Please log in."
            });
        }

        // fetching otp from otp schema
        const otpData = await OTP.find({ email }).sort({ createdAt: -1 });
        // console.log("Otp data is[0] ", otpData[0]);
        if (!otpData || otpData.length === 0) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired or was not found. Please request a new OTP."
            });
        }

        // matching both user otp and db otp;
        if (otpData[0].otp != otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP. Please check the code and try again."
            })
        }

        // checking otp is expired or not
        // TODO: solve it later 
        // if(otpData[0].createdAt < Date.now()){
        //     return res.status(401).json({
        //         success: false,
        //         message: "Otp expired, please try again"
        //     });
        // }

        // hashing password
        const hashedPassword = await bcrypt.hash(password, 10);
        if (!hashedPassword) {
            return res.status(401).json({
                success: false,
                message: "Unable to hashed password"
            });
        }
        // creating user profile dummy data, user can update this is their setting
        const userProfile = await Profile.create({ gender: null, dateOfBirth: null, about: null, phoneNumber: null });
        if (!userProfile) {
            return res.status(400).json({
                success: false,
                message: "Unable to create user profile dummy data"
            });
        }
        // creating user image with firstName and lastName letter of image
        const image = `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`
        // creating user entry in the database
        const newUserData = await User.create({ firstName, lastName, email, password: hashedPassword, accountType, additionalDetails: userProfile._id, image });
        if (!newUserData) {
            return res.status(400).json({
                success: false,
                message: "Unable to create user, please try again."
            });
        }
        // finally return success res
        return res.status(200).json({
            success: true,
            message: "User registered successfully",
            user: newUserData
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error unable to sign up",
            error: error.message
        })
    }
}


// Creating a controller for Log in
exports.logIn = async (req, res) => {
    try {
        // fetching user email and password form req.body
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        // fetching if user is registered or not
        const userData = await User.findOne({ email });
        if (!userData) {
            return res.status(401).json({
                success: false,
                message: "No account found with this email. Please sign up first."
            });
        }

        if (userData.status === "Suspended") {
            return res.status(403).json({
                success: false,
                message: "Your account has been suspended by an administrator. Please contact support."
            })
        }
        // fetching admin setting
        const settings = await AdminSettings.getSettings();
        if (userData.accountType !== "Admin" && settings.maintenanceMode === true) {
            return res.status(403).json({
                success: false,
                message: "Sorry for the inconvenience, platform is currently under maintenance mode. Please try again later."
            })
        }

        // if user registered than match the password
        const comparePassword = await bcrypt.compare(password, userData.password);
        if (comparePassword == false) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password. Please try again."
            });
        }

        // create payload and passing in the token 
        const payload = { email: userData.email, id: userData._id, role: userData.accountType };
        // creating jwt token
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });

        // adding token to the userData note:- this token is only passing or adding in the userData not in the database
        userData.token = token;
        // removing password from the userData note:- removing password only form the object named userData not from database
        userData.password = undefined;

        // creating options for cookie
        const isProduction = process.env.NODE_ENV === "production" || process.env.RENDER === "true";
        const options = {
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
            httpOnly: true,
            sameSite: isProduction ? "none" : "lax",
            secure: isProduction,
        }
        // creating cookie and setting token to the cookie
        return res.cookie("token", token, options).status(200).json({
            success: true,
            message: "User logged in successfully",
            user: userData,
            token
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error while log in",
            error: error.message
        })
    }
}


// Creating a controller for change password 
exports.changePassword = async (req, res) => {
    try {
        // fetching data from req.body
        const { currentPassword, newPassword, confirmNewPassword } = req.body;
        // fetching user id from req.user
        const { id } = req.user;
        if (!currentPassword || !newPassword || !confirmNewPassword || !id) {
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            });
        }

        // compare newPassword and confirmNewPassword
        if (newPassword !== confirmNewPassword) {
            return res.status(400).json({
                success: false,
                message: "New password and confirm password do not match."
            });
        }

        // fetching user details from the db
        const userDetails = await User.findById({ _id: id });
        if (!userDetails) {
            return res.status(404).json({
                success: false,
                message: "User not found. Please log in again."
            });
        }

        // if user found than compare the password of the user form the db
        const passwordCompare = await bcrypt.compare(currentPassword, userDetails.password);
        if (passwordCompare == false) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect."
            });
        }

        // now hash the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        if (!hashedPassword) {
            return res.status(400).json({
                success: false,
                message: "Unable to process new password. Please try again.",
            });
        }

        // now everything is done save the encrypted password in the db
        const finalUserData = await User.findByIdAndUpdate({ _id: id }, { password: hashedPassword }, { new: true });
        if (!finalUserData) {
            return res.status(400).json({
                success: false,
                message: "Unable to update password. Please try again."
            });
        }

        // send update password email (non-blocking if SMTP fails)
        try {
            await mailSender(finalUserData.email, "Your password has been changed successfully", "Password changed successfully");
        } catch (mailError) {
            // console.log("Password change email error:", mailError);
        }

        // every thing is done now return success true response
        return res.status(200).json({
            success: true,
            message: "Password updated successfully",
            user: finalUserData,
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while changing the password",
            error: error.message
        });
    }
}