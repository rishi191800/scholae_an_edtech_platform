// importing mongoose for creating schema
const mongoose = require('mongoose');
// creating courseProgress schema
const courseProgress = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    completedLectures: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubSection"
        }
    ]
});

// exporting models
module.exports = mongoose.model("CourseProgress", courseProgress);