// importing dotenv for fetching environment variable
require('dotenv').config();
// importing course schema
const Course = require('../models/Course');
// importing Section schema
const Section = require('../models/Section');
// importing subSeciton schema
const SubSection = require('../models/SubSection');
// importing user schema
const User = require('../models/User');
// importing category schema
const Category = require('../models/Category');
// importing upload image to cloudinary 
const { uploadImageToCloudinary } = require('../utils/imageUploader');
// importing course progress schema
const CourseProgress = require('../models/CourseProgress');
// importing rating and review schema
const RatingAndReviews = require('../models/RatingAndReviews');
// importing admin settings schema
const AdminSettings = require('../models/AdminSettings');
// importing convert seconds to duration
const { convertSecondsToDuration } = require('../utils/secToDuration');
const { default: mongoose } = require('mongoose');


// creating function to create course
exports.createCourse = async (req, res) => {
    try {
        // fetching course data
        const { courseName, courseDescription, whatYouWillLearn, price, category, tag, status = "Draft", instructions } = req.body;
        // fetching user id 
        const { id } = req.user;
        // fetching course thumbnailImage
        const thumbnailImage = req.files ? req.files.thumbnailImage : null;
        // validating data
        if (!courseName || !courseDescription || !whatYouWillLearn || !price || !thumbnailImage || !category || !tag || !status || !id || !instructions) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // fetching instructor details so that in course section i can add instructor id
        const instructorDetails = await User.findById({ _id: id });
        // validating instructor details and the account belongs to instructor or not
        if (!instructorDetails || instructorDetails.accountType !== "Instructor") {
            return response.status(401).json({
                success: false,
                message: "Instructor not found"
            });
        }
        // fetching category details, note - the actual category which is received in the body is id not actual category value for further details see course schema.
        const categoryDetails = await Category.findById({ _id: category });
        // validating category details
        if (!categoryDetails) {
            return res.status(401).json({
                success: false,
                message: "Invalid category or category not found"
            });
        }
        // upload thumbnail image to cloudinary
        const uploadDetails = await uploadImageToCloudinary(thumbnailImage, process.env.CLOUDINARY_FOLDER);
        // console.log("upload details are ", uploadDetails);
        // validating uploadDetails
        if (!uploadDetails) {
            return res.status(400).json({
                success: false,
                message: "Unable to upload image"
            });
        }
        // creating entry of course in the database
        const courseDetails = await Course.create({ courseName, courseDescription, instructor: instructorDetails._id, whatYouWillLearn, price, thumbnail: uploadDetails.secure_url, category: categoryDetails._id, tag, status, instructions })
        // validating courseDetails
        if (!courseDetails) {
            return res.status(400).json({
                success: false,
                message: "Unable to create course"
            });
        }
        // add course to the instructor account course section
        const updatedInstructorDetails = await User.findByIdAndUpdate({ _id: id }, { $push: { courses: courseDetails._id } }, { new: true }).populate({ path: "courses", populate: { path: "courseContent", populate: { path: "subSection" } } }).exec();
        // validating updatedInstructor details
        if (!updatedInstructorDetails) {
            return res.status(401).json({
                success: false,
                message: "Unable to add course in instructor course section"
            });
        }
        // update category schema (add course in the category schema)
        const updatedCategoryDetails = await Category.findByIdAndUpdate({ _id: category }, { $push: { courses: courseDetails._id } }, { new: true }).populate('courses').exec();
        // validating updatedCategory details
        if (!updatedCategoryDetails) {
            return res.status(401).json({
                success: false,
                message: "Unable to course in category courses section"
            });
        }
        // all things are done now return res 200
        return res.status(200).json({
            success: true,
            message: "Course created successfully",
            data: courseDetails,
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to create coruse",
            error: error.message
        })
    }
}


// creating a function to edit course 
exports.editCourse = async (req, res) => {
    try {
        const { courseName, courseDescription, whatYouWillLearn, price, category, courseId } = req.body;
        const { id } = req.user;
        const thumbnailImage = req.files ? req.files.thumbnailImage : null;
        if (!id || !courseId) {
            return res.status(400).json({
                success: false,
                message: "Course id is required"
            });
        }

        const course = await Course.findOne({ _id: courseId, instructor: id });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found or you do not have permission to edit it"
            });
        }

        const updates = {};
        if (courseName !== undefined) updates.courseName = courseName;
        if (courseDescription !== undefined) updates.courseDescription = courseDescription;
        if (whatYouWillLearn !== undefined) updates.whatYouWillLearn = whatYouWillLearn;
        if (price !== undefined) {
            const parsedPrice = Number(price);
            if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Course price must be a valid non-negative number"
                });
            }
            updates.price = parsedPrice;
        }

        for (const field of ["tag", "instructions"]) {
            if (req.body[field] === undefined) continue;
            try {
                const value = typeof req.body[field] === "string"
                    ? JSON.parse(req.body[field])
                    : req.body[field];
                if (!Array.isArray(value)) throw new Error();
                updates[field] = value;
            } catch {
                return res.status(400).json({
                    success: false,
                    message: `${field} must be a valid JSON array`
                });
            }
        }

        if (category !== undefined) {
            const categoryDetails = await Category.findById(category);
            if (!categoryDetails) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category or category not found"
                });
            }
            updates.category = categoryDetails._id;
        }

        if (thumbnailImage) {
            const uploadDetails = await uploadImageToCloudinary(thumbnailImage, process.env.CLOUDINARY_FOLDER);
            if (!uploadDetails) {
                return res.status(400).json({
                    success: false,
                    message: "Unable to upload image"
                });
            }
            updates.thumbnail = uploadDetails.secure_url;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No course changes were provided"
            });
        }

        const updatedCourseDetails = await Course.findByIdAndUpdate(
            courseId,
            { $set: updates },
            { new: true, runValidators: true }
        )
            .populate("category")
            .populate({ path: "courseContent", populate: { path: "subSection" } })
            .exec();
        if (!updatedCourseDetails) {
            return res.status(400).json({
                success: false,
                message: "Unable to update course"
            });
        }
        // all things are done now return res 200
        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            data: updatedCourseDetails
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error, Unable to update course",
            error: error.message
        });
    }
}


// creating function to get all courses
exports.getAllCourses = async (req, res) => {
    try {
        // fetching all courses from the database
        const allCoursesDetails = await Course.find({ status: "Published" }).populate('instructor').populate('category').select({ courseName: true, courseDescription: true, instructor: true, thumbnail: true, price: true, ratingAndReviews: true, studentsEnrolled: true, category: true }).exec();
        // validating all courses details
        if (!allCoursesDetails) {
            return res.status(401).json({
                success: false,
                message: "Unable to fetched courses"
            });
        }
        // return res 200
        return res.status(200).json({
            success: true,
            message: "All courses fetched successfully",
            data: allCoursesDetails
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to get all courses",
            error: error.message
        });
    }
}


// creating a function to getCourseDetails 
exports.getCourseDetails = async (req, res) => {
    try {
        // fetching courseId from req.body
        const { courseId } = req.body;
        // validating course id
        if (!courseId) {
            return res.status(401).json({
                success: false,
                message: "Course id not available"
            });
        }
        // fetching course Details
        const courseDetails = await Course.findById({ _id: courseId }).populate({ path: "instructor", populate: { path: "additionalDetails" } }).populate("category").populate('ratingAndReviews').populate({ path: "courseContent", populate: { path: "subSection" } }).exec();
        // validating courseDetails
        if (!courseDetails) {
            return res.status(401).json({
                success: false,
                message: "Course not found"
            });
        }
        // converting course total duration
        let totalDurationInSeconds = 0
        courseDetails.courseContent.forEach((content) => {
            content.subSection.forEach((subSection) => {
                const timeDurationInSeconds = parseInt(subSection.timeDuration)
                totalDurationInSeconds += timeDurationInSeconds
            })
        })
        // creating a variable total duration and store the duration length
        const totalDuration = convertSecondsToDuration(totalDurationInSeconds)
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Course fetched successfully",
            data: { courseDetails, totalDuration },
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to get all courses",
            error: error.message
        });
    }
}


// create a function to delete course
exports.deleteCourse = async (req, res) => {
    try {
        // fetching courseId
        const { courseId } = req.body || req.query || req.params;
        // fetching user id
        const { id } = req.user;
        // validating course id
        if (!courseId || !id) {
            return res.status(401).json({
                success: false,
                message: "Course id not found"
            });
        }
        // fetching courseDetails
        const courseDetails = await Course.findById({ _id: courseId }).populate({ path: "courseContent", populate: { path: "subSection" } }).populate("ratingAndReviews").populate({ path: "studentsEnrolled" }).exec();
        // validating courseDetails
        if (!courseDetails) {
            return res.status(401).json({
                success: false,
                message: "Course not found"
            });
        }
        // finding all section length of the course
        const courseContentLength = courseDetails.courseContent.length;
        // fetching sectionDetails using loop 
        for (let index = 0; index < courseContentLength; index++) {
            const sectionDetails = await Section.findById({ _id: courseDetails.courseContent[index]._id });
            // validating sectionDetails
            if (!sectionDetails) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to fetch section details"
                });
            }
            // finding subSection length
            const subSectionLength = sectionDetails.subSection.length;
            for (let i = 0; i < subSectionLength; i++) {
                // fetching subsection and delete sub section
                await SubSection.findByIdAndDelete({ _id: sectionDetails.subSection[i]._id });
            }
            // now delete section also
            await Section.findByIdAndDelete({ _id: sectionDetails._id });
        }
        // Unenroll all students and remove the course from each student's courses list
        const enrolledStudents = courseDetails.studentsEnrolled || [];
        for (const enrollment of enrolledStudents) {
            const studentId = enrollment?.student?._id || enrollment?.student || enrollment;
            if (!studentId) continue;
            // removing all the student from the course
            const updatedCourseProgress = await Course.findByIdAndUpdate({ _id: courseId }, { $pull: { studentsEnrolled: studentId } }, { new: true });
            // validating updatedCourseProgress
            if (!updatedCourseProgress) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to remove students from the course"
                });
            }
            // removing course from students list
            const updatedStudent = await User.findByIdAndUpdate({ _id: studentId }, { $pull: { courses: courseId } }, { returnDocument: "after" });
            if (!updatedStudent) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to delete course from student account"
                });
            }
        }
        // finding rating and reviews length
        const ratingAndReviewsLength = courseDetails.ratingAndReviews.length;
        // deleting rating and reviews
        for (let index = 0; index < ratingAndReviewsLength; index++) {
            await RatingAndReviews.findByIdAndDelete({ _id: courseDetails.ratingAndReviews[index]._id });
        }
        // after deleting everything from the course now delete courses from the instructor account
        const updatedInstructor = await User.findByIdAndUpdate({ _id: id }, { $pull: { courses: courseId } }, { returnDocument: "after" });
        // validating updatedInstructor
        if (!updatedInstructor) {
            return res.status(401).json({
                success: false,
                message: "Unable to update user details"
            });
        }
        // now finally delete course
        const deletedCourseDetails = await Course.findByIdAndDelete({ _id: courseId });
        // validating deletedCourseDetails
        if (!deletedCourseDetails) {
            return res.status(401).json({
                success: false,
                message: "Unable to delete course"
            });
        }
        //now finally return res 200
        return res.status(200).json({
            success: true,
            message: "Course deleted successfully"
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to delete course",
            error: error.message
        });
    }
}


// create a function to fetch instructor courses details
exports.getInstructorCourses = async (req, res) => {
    try {
        // fetching instructor id
        const { id } = req.user;
        // validating instructor id
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "Instructor id not found"
            });
        }
        // fetching instructor details
        const instructorDetails = await User.findById({ _id: id }).populate('courses').exec();
        // validating instructor details
        if (!instructorDetails) {
            return res.status(401).json({
                success: false,
                message: "Instructor details not found"
            });
        }
        // fetching instructor courses using instructor id in course schema
        const instructorCourseDetails = await Course.find({ instructor: id }).sort({ createdAt: -1 }).populate({ path: "courseContent", populate: { path: "subSection" } }).populate('ratingAndReviews').populate('studentsEnrolled').exec();
        // validating instructorCourseDetails
        if (!instructorCourseDetails) {
            return res.status(401).json({
                success: false,
                message: "Instructor courses not found"
            });
        }
        // return res 200
        return res.status(200).json({
            success: true,
            message: "Instructor courses fetched successfully",
            data: instructorCourseDetails
        });
    } catch (error) {
        // console.log(error.message);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch instructor courses",
            error: error.message
        })
    }
}


// creating a function to publish course
exports.changeCourseStatus = async (req, res) => {
    try {
        // fetching user details
        const { courseId, status, pendingReviewMarked = false } = req.body;
        // fetching user id
        const { id } = req.user;
        // validating course id and status
        if (!courseId || !status || !id) {
            return res.status(401).json({
                success: false,
                message: "Course id or status not found"
            });
        }
        const courseDetails = await Course.findById({ _id: courseId });
        if (!courseDetails) {
            return res.status(401).json({
                success: false,
                message: "Course details not found"
            });
        }
        let updateCourseDetails = null;
        // if course is submitted for review by instructor, honor autoApproveCourses setting
        if (status === "Pending Review" && pendingReviewMarked === true) {
            const settings = await AdminSettings.getSettings();
            const targetStatus = settings.autoApproveCourses ? "Published" : "Pending Review";
            updateCourseDetails = await Course.findByIdAndUpdate(
                { _id: courseId },
                { status: targetStatus },
                { returnDocument: "after" }
            );
            if (!updateCourseDetails) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to update course status"
                });
            }
        }
        else if (status === "Pending Review") {
            // console.log("pending course but marked false default")
            updateCourseDetails = await Course.findByIdAndUpdate({ _id: courseId }, { status: "Published" }, { returnDocument: "after" });
            // if course is not marked as pending review
            if (!updateCourseDetails) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to mark course as published"
                });
            }
        }
        // check if course status draft
        if (status === "Draft") {
            // console.log("inside draft course")
            // publish the course
            updateCourseDetails = await Course.findByIdAndUpdate({ _id: courseId }, { status: "Published" }, { returnDocument: "after" });
            // if course is not published 
            if (!updateCourseDetails) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to publish course"
                });
            }
        }
        else if (status === "Published") {
            // console.log("inside published course")
            // unpublish the course
            updateCourseDetails = await Course.findByIdAndUpdate({ _id: courseId }, { status: "Draft" }, { returnDocument: "after" });
            // if course is not published 
            if (!updateCourseDetails) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to unpublish course"
                });
            }
        }

        // everything is done now return res 200 ok
        return res.status(200).json({
            success: true,
            message: `Course ${updateCourseDetails?.status || status} successfully`,
            data: updateCourseDetails
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to publish course",
            error: error.message
        })
    }
}


// creating a function to get full details of course
exports.getFullCourseDetails = async (req, res) => {
    try {
        // fetching courseId
        const { courseId } = req.body;
        // fetching user id
        const { id } = req.user;
        // validating course id
        if (!courseId || !id) {
            return res.status(400).json({
                success: false,
                message: "Course id or user id not found"
            });
        }
        // fetching course details
        const courseDetails = await Course.findById({ _id: courseId }).populate({ path: "courseContent", populate: { path: "subSection" } }).populate('ratingAndReviews').populate('studentsEnrolled').exec();
        // validating course details
        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: "Course details not found"
            });
        }

        // calculate total duration of course
        let totalDurationInSeconds = 0;
        courseDetails.courseContent.forEach((content) => {
            content.subSection.forEach((subSection) => {
                const timeDurationInSeconds = parseInt(subSection.timeDuration)
                totalDurationInSeconds += timeDurationInSeconds
            })
        })

        // calculate total duration in hours and minutes 
        const totalDuration = convertSecondsToDuration(totalDurationInSeconds)

        // finding student course progress (may not exist for instructors editing their own course)
        let completedVideos = [];
        const studentCourseProgress = await CourseProgress.findOne({ courseId: courseId, userId: id });
        if (studentCourseProgress) {
            completedVideos = studentCourseProgress?.completedLectures || [];
        }

        // return res 200
        return res.status(200).json({
            success: true,
            message: "Course details fetched successfully",
            data: {
                courseDetails,
                totalDuration,
                completedVideos
            }
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to get full details of course",
            error: error.message
        })
    }
}