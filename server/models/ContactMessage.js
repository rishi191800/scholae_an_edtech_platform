// importing mongoose for creating schema
const mongoose = require("mongoose");
// creating schema
const contactMessageSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    countryCode: {
        type: String,
        required: true,
        default: "+91"
    },
    topic: {
        type: String,
        required: true,
        enum: [
            "General Inquiry",
            "Course & Enrollment",
            "Technical Support",
            "Billing & Refunds",
            "Become an Instructor"
        ],
        default:"General Inquiry"
    },
    message: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Resolved"],
        default: "Pending"
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    expiresIn: {
        type: Date,
        default: () => Date.now() + 7 * 24 * 60 * 60 * 1000
    }
}, { timestamps: true });
// exporting schema

module.exports = mongoose.model("ContactMessage", contactMessageSchema);
