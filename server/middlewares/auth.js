// importing jwt for authentication and authorization
const jwt = require('jsonwebtoken');
// importing dotenv for environment variable
require('dotenv').config();
// importing user schema for identification weather user is admin or instructor or student
const User = require('../models/User');


// creating a middleware for auth 
exports.auth = async (req, res, next) => {
    try {
        // fetching token from cookie, body, or Authorization header
        const token = req.cookies?.token
            || req.body?.token
            || req.header("Authorization")?.replace("Bearer ", "");
        // if token is missing
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized user"
            });
        }

        // verify the token
        let decode;
        try {
            decode = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            // console.log(error);
            const message =
                error?.name === "TokenExpiredError"
                    ? "Your session has expired. Please log in again."
                    : "Invalid authentication token. Please log in again.";
            return res.status(401).json({
                success: false,
                message,
                error: error.message
            });
        }

        // Verify the user still exists and has not been suspended
        const user = await User.findById(decode.id).select("status accountType");
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Your account no longer exists. Please sign up or log in again."
            });
        }
        if (user.status === "Suspended") {
            return res.status(403).json({
                success: false,
                message: "Your account has been suspended by an administrator. Please contact support."
            });
        }

        req.user = decode;
        next();
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}


// creating a middleware for isStudent
exports.isStudent = async (req, res, next) => {
    try {
        // fetching user details using payload which has already been passed in the req.body while log in
        if (req.user.role !== "Student") {
            return res.status(403).json({
                success: false,
                message: "This action is restricted to student accounts only."
            })
        }
        next();
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "user role cannot be verified, please try again",
            error: error.message
        })
    }
}

// creating a middleware for isInstructor
exports.isInstructor = async (req, res, next) => {
    try {
        // fetching user details using payload which has already been passed in the req.body while log in
        if (req.user.role !== "Instructor") {
            return res.status(403).json({
                success: false,
                message: "This action is restricted to instructor accounts only."
            })
        }
        next();
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "user role cannot be verified, please try again",
            error: error.message
        })
    }
}

// creating a middleware for isAdmin
exports.isAdmin = async (req, res, next) => {
    try {
        // fetching user details using payload which has already been passed in the req.body while log in
        if (req.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "This action is restricted to administrator accounts only."
            })
        }
        next();
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "user role cannot be verified, please try again",
            error: error.message
        })
    }
}

// creating a middleware for isAdmin and isInstructor
exports.isAdminOrInstructor = async (req, res, next) => {
    try {
        // fetching user details using payload which has already been passed in the req.body while log in
        if (req.user.role !== "Admin" && req.user.role !== "Instructor") {
            return res.status(403).json({
                success: false,
                message: "This action is restricted to administrator or instructor accounts only."
            })
        }
        next();
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "user role cannot be verified, please try again",
            error: error.message
        })
    }
}

// creating a middleware for isStudent and isInstructor
exports.isStudentOrInstructor = async (req, res, next) => {
    try {
        // fetching user details using payload which has already been passed in the req.body while log in
        if (req.user.role !== "Student" && req.user.role !== "Instructor") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for student or instructor only"
            })
        }
        next();
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "user role cannot be verified, please try again",
            error: error.message
        })
    }
}

// creating a middleware for isStudent or isInstructor and isAdmin
exports.isStudentOrInstructorOrAdmin = async (req, res, next) => {
    try {
        // fetching user details using payload which has already been passed in the req.body while log in
        if (req.user.role !== "Student" && req.user.role !== "Instructor" && req.user.role !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for student or instructor only"
            })
        }
        next();
    } catch (error) {
        // console.log(error)
        return res.status(500).json({
            success: false,
            message: "user role cannot be verified, please try again",
            error: error.message
        })
    }
}