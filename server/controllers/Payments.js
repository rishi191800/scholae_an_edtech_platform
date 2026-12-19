// importing razorpay instance already created in congig
const { instance } = require('../config/razorpay');
// importing course schema
const Course = require('../models/Course');
// importing user schema
const User = require('../models/User');
// importing mail sender
// importing course progress schema
const CourseProgress = require('../models/CourseProgress');
const mailSender = require('../utils/mailSender');
// importing payment success mail template
const { paymentSuccessEmail } = require('../mail/templates/paymentSuccessEmail');
// importing course enrollment mail template
const { courseEnrollmentEmail } = require('../mail/templates/courseEnrollmentEmail');
// importing mongoose to convert user id from string to object
const { default: mongoose } = require('mongoose');
const crypto = require('crypto');

// creating a function to capture payment and initiate razorpay order (this can purchase multiple courses at a time)
exports.capturePayment = async (req, res) => {
    try {
        // fetching courses and user id from req body
        const { courses } = req.body;
        const { id } = req.user;
        // if courses length is 0
        if (courses.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No courses found"
            });
        }
        // calculating total amount
        let totalAmount = 0;
        // looping through courses to add the price of each course
        for (let i = 0; i < courses.length; i++) {
            let course;
            try {
                course = await Course.findById(courses[i]);
                if (!course) {
                    return res.status(404).json({
                        success: false,
                        message: "Courses not found",
                    })
                }
                // checking if the user has already purchased the course or not
                const isAlreadyEnrolled = (course.studentsEnrolled || []).some(
                    (enrollment) =>
                        enrollment?.student?.toString() === id.toString() ||
                        enrollment?.toString() === id.toString()
                );
                if (isAlreadyEnrolled) {
                    return res.status(200).json({
                        success: false,
                        message: "You have already purchased this course",
                    })
                }
                totalAmount += course.price;
            } catch (error) {
                console.log(error);
                return res.status(500).json({
                    success: false,
                    message: "Internal server error unable to find the price of the course",
                    error: error.message
                });
            }
        }
        // creating options to initiate payment
        const options = {
            amount: totalAmount * 100,
            currency: "INR",
            receipt: Math.random(Date.now()).toString(),
            notes: {
                courses,
                userId: id,
            }
        }
        // creating order
        try {
            const order = await instance.orders.create(options);
            // now all things are done return res 200
            return res.status(200).json({
                success: true,
                message: "Order created successfully",
                order,
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                success: false,
                message: "Failed to create order",
                error: error.message
            });
        }
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Failed to capture payment",
            error: error.message
        })
    }
}

// creating a function to verify the payment
exports.verifyPayment = async (req, res) => {
    try {
        // fetching razorpay order id, payment id, signature, userId and courses from req body
        const razorpay_order_id = req.body?.razorpay_order_id;
        const razorpay_payment_id = req.body?.razorpay_payment_id;
        const razorpay_signature = req.body?.razorpay_signature;
        const courses = req.body?.courses;
        console.log("Printing courses in verify payment ", courses);
        const { id } = req.user;
        // validating all the fetched values
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !courses || !id) {
            return res.status(404).json({
                success: false,
                message: "All values are required",
            });
        }
        // adding pipe character between the order id and payment id this is written in razorpay documentation
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        // creating expectedSignature using the body and razorpay secret
        const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_SECRET).update(body.toString()).digest("hex");
        // comparing expectedSignature with the signature sent by the user
        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Invalid signature",
            });
        }
        // enrollment of user
        // converting userId from string to object type
        const uid = new mongoose.Types.ObjectId(id);
        // updating the users course list
        let user;
        let course;
        for (let i = 0; i < courses.length; i++) {
            user = await User.findByIdAndUpdate(uid, { $push: { courses: courses[i] } }, { returnDocument: 'after' });
            // updating the courses student list
            course = await Course.findByIdAndUpdate({_id: courses[i]}, { $push: { studentsEnrolled: { student: uid, purchasedDate: new Date() } } }, { new: true });
            console.log("printing user and course in verify payment after updating", user, course);
            // validating if user and course are found or not
            if (!user || !course) {
                return res.status(404).json({
                    success: false,
                    message: "User or course not found",
                });
            }
            // creating course progress of all the courses
            const courseProgressDetails = await CourseProgress.create({courseId: courses[i], userId: uid});
            // validating courseProgressDetails
            if(!courseProgressDetails){
                return res.status(400).json({
                    success: false,
                    message: "unable to create course progress"
                });
            }
        }
        // send mail to user
        const emailResponse = await mailSender(user.email, "Congratulation for purchasing the course", courseEnrollmentEmail(course.courseName, user.firstName));
        // validating if the mail is sent or not
        if (!emailResponse) {
            return res.status(500).json({
                success: false,
                message: "Failed to send mail",
                error: emailResponse.error.message
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Signature verified successfully",
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to verify signature",
            error: error.message
        })
    }
}


// creating a function to capturing the payment and initiate the razorpay order (this can purchase only single course individually)
// exports.capturePayment = async (req, res) => {
//     try {
//         // fetching courseId and userId
//         const { courseId } = req.body;
//         const { id } = req.user;
//         // validating courseId and user id
//         if (!courseId || !id) {
//             return res.status(401).json({
//                 success: false,
//                 message: "course id or user id not found"
//             });
//         }
//         // fetching course is valid or not
//         const courseDetails = await Course.findById({ _id: courseId });
//         // validating courseDetails
//         if (!courseDetails) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Invalid course or course not found"
//             });
//         }
//         // if the user id is in string then convert it into object type
//         const userId = new mongoose.Types.ObjectId(id);
//         // check if the user has already purchased the course or not
//         const alreadyPurchased = await courseDetails.studentsEnrolled.includes(userId);
//         // validating already purchased
//         if (alreadyPurchased) {
//             return res.status(400).json({
//                 success: false,
//                 message: "User already have purchased the course"
//             });
//         }
//         // now create order
//         const amount = courseDetails.price * 100;
//         const currency = "INR";
//         const notes = { id, courseId };
//         const options = {
//             amount,
//             currency,
//             receipt: Math.random(Date.now()).toString(),
//             notes
//         }
//         // proceed to payment
//         try {
//             var paymentDetails = await instance.orders.create(options);
//             console.log("Payment details are ", paymentDetails);
//         } catch (error) {
//             console.log(error);
//             return res.status(403).json({
//                 success: false,
//                 message: "Payment failure",
//                 error: error.message
//             });
//         }
//         // all things are done return res 200
//         return res.status(200).json({
//             success: true,
//             message: "Payment captured",
//             data: { paymentDetails, courseDetails, orderId: paymentDetails.id }
//         })
//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             success: false,
//             message: "Internal server error Unable to capture payments",
//             error: error.message
//         })
//     }
// }


// creating a function to verify signature so that the payment was done by actual student and enrolled into the courses

exports.verifySignature = async (req, res) => {
    try {
        // fetching webhook secret from environement variable
        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
        // fetching hashed signature from the req.headers which is set by razorpay during payment captured
        const signature = req.headers['x-razorpay-signature']
        // validating webhook secret and signature 
        if (!webhookSecret || !signature) {
            return res.status(401).json({
                success: false,
                message: "signature missing"
            });
        }
        // now need to compare webhook secret and signature but signature is in hashed form so it cannot be convert back to the key so what i think, hashed the webhooksecret and than compare it with signature 

        // trying to hashed the webhook secret
        const hashedWebHook = await crypto.createHmac('sha256', webhookSecret).update(JSON.stringify(req.body)).digest('hex');
        // validating hashedWebHook
        if (!hashedWebHook) {
            return res.status(401).json({
                success: false,
                message: "unable to hashed key"
            });
        }
        // now match the both key
        if (hashedWebHook !== signature) {
            return res.status(401).json({
                success: false,
                message: "Signature is not matching"
            });
        }
        // fetching userid and course id from razorypay notes which i have already passed during payment capture 
        const { courseId, id } = req.body.payload.payment.entity.notes;
        // validating data
        if (!courseId || !id) {
            return res.status(401).json({
                success: false,
                message: "coruseId or user id not found"
            });
        }
        // fetch the course and enroll the student in the course
        const courseDetails = await Course.findByIdAndUpdate({ _id: courseId }, { $push: { studentsEnrolled: {student: id}} }, { new: true });
        // validating courseDetails
        if (!courseDetails) {
            return res.status(401).json({
                success: false,
                message: "Student unable to enroll into the courses"
            });
        }
        // now add the courses into the student courses section
        const updatedUserDetails = await User.findByIdAndUpdate({ _id: id }, { $push: { courses: courseDetails._id } }, { new: true });
        // validating data
        if (!updatedUserDetails) {
            return res.status(401).json({
                success: false,
                message: "courses cannot be added in the user details"
            });
        }
        // now send enrolled mail to the student
        const mailResponse = await mailSender(updatedUserDetails.email, "You have successfully purchased the course", courseEnrollmentEmail);
        // validating mail response
        if (!mailResponse) {
            return res.status(401).json({
                success: false,
                message: "Unable to send course enrollment email"
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "You have successfully purchased the course and enrolled the course",
            data: { courseDetails, updatedUserDetails }
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error Unable to capture payments",
            error: error.message
        })
    }
}


// creating a function to send payment email
exports.sendPaymentSuccessEmail = async (req, res) => {
    try {
        // fetching order related data from body
        const { orderId, paymentId, amount } = req.body;
        // fetching userid
        const { id } = req.user;
        // validating data
        if (!orderId || !paymentId || !amount || !id) {
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            });
        }
        // fetching user data
        const user = await User.findById({ _id: id });
        // validating user
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }
        // now fetching the user email and send the email
        const mailResponse = await mailSender(user.email, "Payment successful", paymentSuccessEmail(user.firstName + " " + user.lastName, amount / 100, orderId, paymentId));
        // validating mail response
        if (!mailResponse) {
            return res.status(401).json({
                success: false,
                message: "Unable to send payment email"
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Payment email sent successfully",
            data: { orderId, paymentId, amount, user }
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to send payment email",
            error: error.message
        })
    }
}