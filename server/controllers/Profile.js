// importing profile schema
const Profile = require('../models/Profile');
// importing user schema
const User = require('../models/User');
// importing course schema
const Course = require('../models/Course');
// importing course progress schema
const CourseProgress = require('../models/CourseProgress');
// importing payment schema
const Payment = require('../models/Payment');
// importing admin settings schema
const AdminSettings = require('../models/AdminSettings');
// importing upload image to cloudinary for uploading profile picture
const { uploadImageToCloudinary } = require('../utils/imageUploader');
// importing dotenv config for accessing environment variable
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
        // console.log(error);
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
        // now delete user Profile (additional Details)
        await Profile.findByIdAndDelete({ _id: userDetails.additionalDetails });
        // now find the length of the courses if available
        const courseLength = userDetails.courses.length;
        // traversing the array of the courses
        for (let index = 0; index < courseLength; index++) {
            // Unenroll the student from each enrolled course
            const courseDetails = await Course.findByIdAndUpdate(
                userDetails.courses[index],
                { $pull: { studentsEnrolled: { student: userDetails._id } } },
                { returnDocument: 'after' }
            );
            // validating courseDetails
            if (!courseDetails) {
                return res.status(401).json({
                    success: false,
                    message: "Unable to delete user form the enrolled courses"
                });
            }
        }
        // delete user form the user schema
        await User.findByIdAndDelete({ _id: id });
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        // console.log(error);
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
        const profilePicture = req.files?.profilePicture;
        // validating data
        if (!profilePicture || !id) {
            return res.status(400).json({
                success: false,
                message: "Please select a profile picture to upload.",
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
        // console.log(error);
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
        // console.log(error);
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
        // console.log("error in getting enrolled courses", error);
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
        const { id } = req.user;
        // validating user details
        if (!id) {
            return res.status(404).json({
                success: false,
                message: "Instructor not found"
            });
        }
        // fetching courseDetails
        const courseDetails = await Course.find({ $and: [{ instructor: id }, { status: { $ne: "Draft" } }, { status: { $ne: "Pending Review" } }] }, { courseName: true, courseDescription: true, studentsEnrolled: true, price: true, thumbnail: true },).populate({ path: "studentsEnrolled.student" }).exec();
        // validating courseDetails
        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            })
        }
        // fetching course data from courseDetails
        const courseData = courseDetails.map((course) => {
            const totalStudentsEnrolled = course.studentsEnrolled.map((enrollment) => { return enrollment.student ? +1 : 0 }).reduce((total, count) => total + count, 0);
            const totalMoneyEarnedFromThisCourse = totalStudentsEnrolled * (course.price || 0);
            // creating course data with stats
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
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}


// creating admin dashboard
exports.adminDashboard = async (req, res) => {
    try {
        // fetching filter from query params (with body fallback) and admin id
        const filter = req.query?.filter || req.body?.filter || "24 Hours";
        const { id } = req.user;
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            });
        }
        // fetching all user details (excluding password hashes)
        const allUser = await User.find().select("-password");
        // validating all user
        if (!allUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        // fetching all course details
        const allCourse = await Course.find().populate({ path: "courseContent", populate: { path: "subSection" } }).populate("instructor").populate("category").exec();
        // validating all course
        if (!allCourse) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }
        // calculate total students enrolled 
        const totalStudentsEnrolled = allCourse.reduce((acc, course) => acc + (course.studentsEnrolled?.length || 0), 0);
        // calculate total amount earned 
        const totalAmountEarned = allCourse.reduce((acc, course) => acc + (course.studentsEnrolled?.length || 0) * (course.price || 0), 0);
        // calculate total instructor and students
        const totalInstructor = allUser.filter((user) => user.accountType === "Instructor");
        const allStudents = allUser.filter((user) => user.accountType === "Student");
        // calculate all published course
        const allPublishedCourse = allCourse.filter((course) => course.status === "Published");
        // calculate all drafts course
        const allCourseDrafts = allCourse.filter((course) => course.status === "Draft");
        // calculating current month earning with course purchase date
        let currentMonthEarning = 0;
        let pastMonthEarning = 0;
        // fetching current data
        const now = new Date();
        // calculating date according to filter
        const getPreviousDate = (date, selectedFilter) => {
            const previousDate = new Date(date);

            switch (selectedFilter) {
                case "24 Hours":
                case "24h":
                    previousDate.setHours(previousDate.getHours() - 24);
                    break;

                case "7 Days":
                case "7d":
                    previousDate.setDate(previousDate.getDate() - 7);
                    break;

                case "30 Days":
                case "30d":
                    previousDate.setDate(previousDate.getDate() - 30);
                    break;

                case "1 Year":
                case "12m":
                    previousDate.setFullYear(previousDate.getFullYear() - 1);
                    break;

                default:
                    previousDate.setHours(previousDate.getHours() - 24);
            }

            return previousDate;
        };
        // calculate current and previous period
        const currentPeriodStart = getPreviousDate(now, filter);
        const previousPeriodStart = getPreviousDate(currentPeriodStart, filter);
        // calculate currentPeriodRevenue and previousPeriodRevenue
        let currentPeriodRevenue = 0;
        let previousPeriodRevenue = 0;
        // creating currentMonthStart variable
        const currentMonthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
        // creating nextMonthStart
        const nextMonthStart = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1);
        // creating previousMonthStart
        const previousMonthStart = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1);
        // calculate revenue based on purchaseDate
        allCourse.forEach(course => {
            (course.studentsEnrolled || []).forEach(enrollment => {

                const purchasedDate = new Date(enrollment.purchasedDate);

                if (Number.isNaN(purchasedDate.getTime())) return;

                const price = course.price || 0;

                // Current period revenue
                if (purchasedDate >= currentPeriodStart && purchasedDate <= now) {
                    currentPeriodRevenue += price;
                }
                // Previous period revenue
                else if (purchasedDate >= previousPeriodStart && purchasedDate < currentPeriodStart) {
                    previousPeriodRevenue += price;
                }

                // Current and previous calendar month earnings
                if (purchasedDate >= currentMonthStart && purchasedDate < nextMonthStart) {
                    currentMonthEarning += price;
                } else if (purchasedDate >= previousMonthStart && purchasedDate < currentMonthStart) {
                    pastMonthEarning += price;
                }
            });
        });
        // Calculate revenue difference
        const revenueDifference = currentPeriodRevenue - previousPeriodRevenue;

        // Calculate percentage change
        let revenuePercentage = 0;

        if (previousPeriodRevenue > 0) {
            revenuePercentage = (revenueDifference / previousPeriodRevenue) * 100;
        }
        else if (currentPeriodRevenue > 0) {
            revenuePercentage = 100;
        }
        // Build time-series buckets for Revenue & Enrollment line chart
        const buildAnalyticsChart = (courses, selectedFilter, referenceDate) => {
            const buckets = [];
            const end = new Date(referenceDate);

            if (selectedFilter === "24 Hours" || selectedFilter === "24h") {
                for (let i = 23; i >= 0; i--) {
                    const start = new Date(end);
                    start.setMinutes(0, 0, 0);
                    start.setHours(end.getHours() - i);
                    const bucketEnd = new Date(start);
                    bucketEnd.setHours(start.getHours() + 1);
                    buckets.push({
                        label: start.toLocaleTimeString("en-US", { hour: "numeric" }),
                        start,
                        end: bucketEnd,
                        revenue: 0,
                        enrollments: 0,
                    });
                }
            } else if (selectedFilter === "1 Year" || selectedFilter === "12m") {
                for (let i = 11; i >= 0; i--) {
                    const start = new Date(end.getFullYear(), end.getMonth() - i, 1);
                    const bucketEnd = new Date(end.getFullYear(), end.getMonth() - i + 1, 1);
                    buckets.push({
                        label: start.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
                        start,
                        end: bucketEnd,
                        revenue: 0,
                        enrollments: 0,
                    });
                }
            } else {
                const days = selectedFilter === "7 Days" || selectedFilter === "7d" ? 7 : 30;
                for (let i = days - 1; i >= 0; i--) {
                    const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - i);
                    const bucketEnd = new Date(end.getFullYear(), end.getMonth(), end.getDate() - i + 1);
                    buckets.push({
                        label:
                            days === 7
                                ? start.toLocaleDateString("en-US", { weekday: "short" })
                                : start.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
                        start,
                        end: bucketEnd,
                        revenue: 0,
                        enrollments: 0,
                    });
                }
            }

            courses.forEach((course) => {
                const price = course.price || 0;
                (course.studentsEnrolled || []).forEach((enrollment) => {
                    const rawDate = enrollment?.purchasedDate || enrollment?.enrolledAt;
                    if (!rawDate) return;
                    const purchasedDate = new Date(rawDate);
                    if (Number.isNaN(purchasedDate.getTime())) return;

                    const matchingBucket = buckets.find(
                        (bucket) => purchasedDate >= bucket.start && purchasedDate < bucket.end
                    );
                    if (matchingBucket) {
                        matchingBucket.revenue += price;
                        matchingBucket.enrollments += 1;
                    }
                });
            });

            return {
                labels: buckets.map((b) => b.label),
                revenue: buckets.map((b) => b.revenue),
                enrollments: buckets.map((b) => b.enrollments),
            };
        };

        const analyticsChart = buildAnalyticsChart(allCourse, filter, now);

        // fetching all payment records for admin Payments & Revenue dashboard
        const paymentDetails = await Payment.find({})
            .populate("user", "firstName lastName email")
            .populate("courses", "courseName price")
            .sort({ createdAt: -1 })
            .exec();

        // fetching platform settings from database
        const settings = await AdminSettings.getSettings();

        // creating all admin dashboard data
        const allAdminDashboardData = {
            allPublishedCourse,
            allCourseDrafts,
            allCourse,
            totalAmountEarned,
            totalStudentsEnrolled,
            totalInstructor,
            allStudents,
            paymentDetails,
            commissionPercent: settings.commissionPercent,
            autoApproveCourses: settings.autoApproveCourses,
            maintenanceMode: settings.maintenanceMode,
            currentMonthEarning,
            pastMonthEarning,
            currentPeriodRevenue,
            previousPeriodRevenue,
            revenueDifference,
            revenuePercentage,
            filter,
            analyticsChart,
        };
        // everything is ok now return response 200
        return res.status(200).json({
            success: true,
            message: "Admin dashboard fetched successfully",
            data: allAdminDashboardData
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}


// function to change user status
exports.changeUserStatus = async (req, res) => {
    try {
        // fetching user details
        const { userId, status } = req.body;
        // fetching user by id
        const { id } = req.user;
        // validating data
        if (!userId || !status || !id) {
            return res.status(400).json({
                success: false,
                message: "User ID and status are required.",
                error: "Invalid input"
            })
        }
        // fetching user by id
        const userDetails = await User.findById({ _id: userId });
        // validating user details
        if (!userDetails) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }
        let updatedUser = null;
        if (status === "Active") {
            updatedUser = await User.findByIdAndUpdate({ _id: userId }, { status: "Suspended" }, { returnDocument: "after" });
            if (!updatedUser) {
                return res.status(400).json({
                    success: false,
                    message: "Unable to suspend user account."
                });
            }
        }
        else if (status === "Suspended") {
            updatedUser = await User.findByIdAndUpdate({ _id: userId }, { status: "Active" }, { returnDocument: "after" });
            if (!updatedUser) {
                return res.status(400).json({
                    success: false,
                    message: "Unable to activate user account."
                });
            }
        }
        else {
            return res.status(400).json({
                success: false,
                message: "Invalid user status value."
            });
        }
        // everything is ok now return response 200
        return res.status(200).json({
            success: true,
            message: "User status updated successfully",
            data: updatedUser
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}


// Public endpoint returning only non-sensitive maintenance status for all visitors
exports.getMaintenanceStatus = async (req, res) => {
    try {
        const settings = await AdminSettings.getSettings();
        return res.status(200).json({
            success: true,
            data: {
                maintenanceMode: Boolean(settings.maintenanceMode),
            },
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch maintenance status",
            error: error.message,
        });
    }
};


// Fetch persisted admin platform settings
exports.getAdminSettings = async (req, res) => {
    try {
        // fetching admin id
        const { id } = req.user;
        // validating id
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Admin ID is required."
            })
        }
        // fetching admin by id
        const adminDetails = await User.findById({ _id: id });
        // validating admin details
        if (!adminDetails || adminDetails.accountType !== "Admin") {
            return res.status(404).json({
                success: false,
                message: "Admin not found."
            });
        }
        const settings = await AdminSettings.getSettings();

        return res.status(200).json({
            success: true,
            message: "Admin settings fetched successfully",
            data: settings,
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch admin settings",
            error: error.message,
        });
    }
};


// Update persisted admin platform settings
exports.updateAdminSettings = async (req, res) => {
    try {
        const { commissionPercent, autoApproveCourses, maintenanceMode } = req.body;
        const { id } = req.user;

        if (commissionPercent === undefined || commissionPercent === "" || !id) {
            return res.status(400).json({
                success: false,
                message: "Commission percent is required",
            });
        }

        const parsedCommission = Number(commissionPercent);
        if (!Number.isFinite(parsedCommission) || parsedCommission < 0 || parsedCommission > 100) {
            return res.status(400).json({
                success: false,
                message: "Commission percent must be between 0 and 100",
            });
        }

        const settings = await AdminSettings.getSettings();
        const updatedSettings = await AdminSettings.findByIdAndUpdate(
            settings._id,
            {
                $set: {
                    commissionPercent: parsedCommission,
                    autoApproveCourses: Boolean(autoApproveCourses),
                    maintenanceMode: Boolean(maintenanceMode),
                    updatedBy: id,
                },
            },
            { new: true, runValidators: true }
        );

        return res.status(200).json({
            success: true,
            message: "Platform settings updated successfully",
            data: updatedSettings,
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to update admin settings",
            error: error.message,
        });
    }
};
