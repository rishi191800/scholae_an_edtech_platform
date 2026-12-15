// importing profile schema
const Profile = require('../models/Profile');
// importing user schema
const User = require('../models/User');
// importing course schema
const Course = require('../models/Course');
// importing course progress schema
const CourseProgress = require('../models/CourseProgress');
// importing upload image to cloudinary for uploading profile picture
const { uploadImageToCloudinary } = require('../utils/imageUploader');
// importing dotenv config for accessing environement variable
require('dotenv').config();
// importing convert seconds to duration from utils
const { convertSecondsToDuration } = require('../utils/secToDuration');



// creating a function to update profile schema
exports.updateProfile = async (req, res) => {
    try {
        // fetching profile data
        const { gender, dateOfBirth = "", about = "", phoneNumber, countryCode = "+91" } = req.body;
        // fetching user id
        const { id } = req.user;
        // validating data
        if (!gender || !phoneNumber || !id) {
            return res.status(401).json({
                success: false,
                message: "All fields are required"
            });
        }
        // first fetching user details so that profile details can be found
        const userDetails = await User.findById({ _id: id }).populate('additionalDetails').exec();
        // validating user details
        if (!userDetails) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }
        // fetching profile details and update it
        const updatedProfileDetails = await Profile.findByIdAndUpdate({ _id: userDetails?.additionalDetails?._id }, { gender, dateOfBirth, about, phoneNumber, countryCode }, { new: true });
        // validating updatedProfileDetails
        if (!updatedProfileDetails) {
            return res.status(401).json({
                success: false,
                message: "Unable to update profile"
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            data: { userDetails, updatedProfileDetails }
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to update profile",
            error: error.message
        });
    }
}


// creating a function to delete user profile
exports.deleteProfile = async (req, res) => {
    try {
        // fetching user id
        const { id } = req.user;
        // validating user id
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "user id not found"
            });
        }
        // fetching user details for delete profile, courses and courseProgress first after that delete user form the schema note- this is my point of view
        const userDetails = await User.findById({ _id: id });
        // validating userDetails
        if (!userDetails) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        // now delete user Profile (additonal Details)
        await Profile.findByIdAndDelete({ _id: userDetails.additionalDetails });
        // now find the length of the courses if available
        const courseLength = userDetails.courses.length;
        // traversing the array of the courses
        for (let index = 0; index < courseLength; index++) {
            // fetching courses note - first unenrolled the student from the course section
            const courseDetails = await Course.findByIdAndUpdate({ _id: userDetails.courses[index] }, { $pop: { studentsEnrolled: userDetails._id } }, { new: true }).populate({ path: "courses", populate: { path: "studentsEnrolled", populate: { path: "additionalDetails" } } });
            // validating courseDetails
            if (!courseDetails) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to delete user form the enrolled courses"
                });
            }
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to delete user profile",
            error: error.message
        });
    }
}


// creating a function to update profile picture
exports.updateProfilePicture = async (req, res) => {
    try {
        // fetching user id
        const { id } = req.user;
        // fetching image file from req.files.profilePicture
        const profilePicture = req.files.profilePicture;
        console.log(profilePicture);
        // validating data
        if (!profilePicture || !id) {
            return res.status(401).json({
                success: false,
                message: "all fields are required",
                data: { profilePicture, id }
            });
        }
        // uploading profile picture to cloudinary
        const uploadedProfilePicture = await uploadImageToCloudinary(profilePicture, process.env.CLOUDINARY_FOLDER, 1000, 1000);
        // validating upload profile picture
        if (!uploadedProfilePicture) {
            return res.status(401).json({
                success: false,
                message: "Unable to upload profile picture"
            });
        }
        // updating user details 
        const updatedUserDetails = await User.findByIdAndUpdate({ _id: id }, { image: uploadedProfilePicture.secure_url }, { new: true });
        // validating updated user details
        if (!updatedUserDetails) {
            return res.status(400).json({
                success: false,
                message: "User can't be updated right now"
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            data: updatedUserDetails
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "internal server error, Unable to update profile picture",
            error: error.message
        });
    }
}


// creating function to get all user details 
exports.getAllUserDetails = async (req, res) => {
    try {
        // fetching user id 
        const { id } = req.user;
        // validating user id
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "user id not found"
            });
        }
        // fetching user details
        const userDetails = await User.findById({ _id: id }).populate({ path: "additionalDetails" }).populate({ path: "courses", populate: { path: "courseContent", populate: { path: "subSection" } } }).exec();
        // validating user details
        if (!userDetails) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            })
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "User details fetched successfully",
            data: userDetails
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to get all user details",
            error: error.message
        });
    }
}



// create a function to get enrolled user details
exports.getEnrolledCourses = async (req, res) => {
    try {
        // fetching user id from the req.user
        const { id } = req.user;
        // validating user id
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "user id not found"
            });
        }
        // fetching user details and populate courses
        let userDetails = await User.findById({ _id: id }).populate({
            path: "courses",
            populate: {
                path: "courseContent",
                populate: {
                    path: "subSection"
                }
            }
        }).exec();

        // validating user details
        if (!userDetails) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        userDetails = userDetails.toObject();
        // filter out any null/undefined courses (e.g. if a course was deleted)
        userDetails.courses = (userDetails.courses || []).filter(course => Boolean(course));

        for (var i = 0; i < userDetails.courses.length; i++) {
            let totalDurationInSeconds = 0;
            let SubsectionLength = 0;
            const courseContent = userDetails.courses[i].courseContent || [];

            for (var j = 0; j < courseContent.length; j++) {
                const subSections = courseContent[j]?.subSection || [];
                totalDurationInSeconds += subSections.reduce(
                    (acc, curr) => acc + (parseInt(curr?.timeDuration, 10) || 0),
                    0
                );
                SubsectionLength += subSections.length;
            }
            userDetails.courses[i].FotalDuration = convertSecondsToDuration(totalDurationInSeconds);

            let courseProgress = await CourseProgress.findOne({
                courseId: userDetails.courses[i]._id,
                userId: id
            });
            if (!courseProgress) {
                courseProgress = await CourseProgress.findOne({
                    courseId: userDetails.courses[i]._id
                });
            }

            const completedLectureCount = courseProgress?.completedLectures?.length || 0;
            if (SubsectionLength === 0) {
                userDetails.courses[i].progressPercentage = 100;
            } else {
                // To make it up to 2 decimal point
                const multiplier = Math.pow(10, 2);
                userDetails.courses[i].progressPercentage =
                    Math.round((completedLectureCount / SubsectionLength) * 100 * multiplier) / multiplier;
            }
        }

        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Enrolled courses fetched successfully",
            data: userDetails.courses
        });

    } catch (error) {
        console.log("error in getting enrolled courses", error);
        return res.status(500).json({
            success: false,
            message: "Unable to get enrolled courses",
            error: error.message
        });
    }
}


// creating function of instructor dashboard
exports.instructorDashboard = async (req, res) => {
    try {
        // fetching user details
        const {id} = req.user;
        // validating user details
        if(!id){
            return res.status(404).json({
                success: false,
                message: "Instructor not found"
            });
        }
        // fetching courseDetails
        const courseDetails = await Course.find({instructor: id});
        // validating courseDetials
        if(!courseDetails){
            return res.status(404).json({
                success: false,
                message: "Course not found"
            })
        }
        // fetching course data from courseDetials
        const courseData = courseDetails.map((course) => {
            const totalStudentsEnrolled = course.studentsEnrolled.length;
            const totalMoneyEarnedFromThisCourse = totalStudentsEnrolled * course.price;
            // creting course data with stats
            const courseDataWithStats = {
                _id: course._id,
                courseName: course.courseName,
                courseDescription: course.courseDescription,
                totalStudentsEnrolled,
                totalMoneyEarnedFromThisCourse,
            }
            return courseDataWithStats;
        });
        // now everything is done return 200 success
        return res.status(200).json({
            success: true,
            message: "Instructor dashboard fetched successfully",
            data: courseData, courseDetails
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}