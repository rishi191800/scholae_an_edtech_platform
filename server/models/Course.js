// importing mongoose for creating models 
const mongoose = require('mongoose');
// creating course schema 
const courseSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: true,
        trim: true
    },
    courseDescription: {
        type: String,
        required: true,
        trim: true
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    whatYouWillLearn: {
        type: String,
        required: true,
        trim: true
    },
    courseContent: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Section",
        }
    ],
    ratingAndReviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RatingAndReviews"
        }
    ],
    price: {
        type: Number,
        required: true,
    },
    thumbnail: {
        type: String,
        required: true,
        trim: true
    },
    tag: {
        type: [String],
        required: true
    }
    , category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    studentsEnrolled: [
        {
            student: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },
            purchasedDate: {
                type: Date,
                default: Date.now,
            },
        }
    ],
    instructions: {
        type: [String]
    },
    status: {
        type: String,
        enum: ["Draft", "Published", "Pending Review"],
        default: "Draft"
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// exporting course schema
module.exports = mongoose.model("Course", courseSchema);