// importing course schema
const Course = require('../models/Course');
// importing Section schema
const Section = require('../models/Section');
// importing subSeciton schema
const SubSection = require('../models/SubSection');
// importing user schema
const User = require('../models/User');
// importing course progress schema
const CourseProgress = require('../models/CourseProgress');
// importing convert seconds to duration
const { convertSecondsToDuration } = require('../utils/secToDuration');
const { default: mongoose } = require('mongoose');



// creating a function to update course progress 
exports.updateCourseProgress = async (req, res) => {
    try {
        // fetching user details
        const { courseId, subSectionId } = req.body;
        const { id } = req.user;
        // validating user details
        if (!id || !courseId || !subSectionId) {
            res.status(400).json({
                success: false,
                message: "All fielda are required"
            });
        }
        // fetching userDetails form userid
        const userDetails = await User.findById({ _id: id });
        // validing user details
        if (!userDetails) {
            return res.status(400).json({
                success: false,
                message: "Invalid User"
            });
        }
        // fetching course from courseId
        const subSectionDetails = await SubSection.findById({ _id: subSectionId })
        // validating courseDetails
        if (!subSectionDetails) {
            return res.status(400).json({
                success: false,
                message: "Invalid Course"
            });
        }
        // check if user and this couse present in the course progress schema or not
        const courseProgressDetails = await CourseProgress.findOne({ courseId: courseId, userId: id });
        // validating courseProgressDetails where completed videos exists or not in the db
        if (!courseProgressDetails) {
            return res.status(404).json({
                success: false,
                message: "Course does not exists"
            });
        }
        else {
            if (courseProgressDetails.completedLectures.includes(subSectionDetails._id)) {
                return res.status(400).json({
                    message: "Lecture has completed successfully"
                });
            }
        }
        // update course progress and push the subSeciton id in the schema
        const updatedCourseProgressDetails = await CourseProgress.findOneAndUpdate({ courseId: courseId, userId: userDetails._id }, { $addToSet: { completedLectures: subSectionDetails._id } }, { returnDocument: 'after' });
        // validing updatedCourseProgressDetails
        if (!updatedCourseProgressDetails) {
            return res.status(400).json({
                success: false,
                message: "Unable to mark as completed Lectures"
            });
        }
        // now all things are done return true 200 ok
        return res.status(200).json({
            success: true,
            message: "Mark as completed successfully",
            data: updatedCourseProgressDetails
        })
    } catch (error) {
        // console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}


// creating a function to get progress percentage of the course
exports.getProgressPercentage = async (req, res) => {
    try {
        // fetching course id and user id 
        const { courseId } = req.body;
        const { id } = req.user;
        // validating user detials
        if (!courseId || !id) {
            return res.status(404).json({
                success: false,
                message: "All fields are required"
            });
        }
        // fetching course details
        const courseDetails = await CourseProgress.findOne({ courseId: courseId, userId: id }).populate({ path: "courseId", populate: { path: "courseContent" } }).exec();
        // validating courseDetails
        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: "course not available"
            });
        }
        // finding total no of lectures
        let lectures = 0;
        courseDetails?.courseId?.courseContent.forEach((section) => {
            lectures += section.subSection.length || 0;
        });
        // finding progress percentage
        let progressPercentage = (courseDetails.completedLectures.length / lectures) * 100;
        const multiplier = Math.pow(10, 2)
        progressPercentage = Math.round(progressPercentage * multiplier) / multiplier
        // now all things are done so return success res 200
        return res.status(200).json({
            data: progressPercentage,
            message: "Successfully fetched Course progress",
        })
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}