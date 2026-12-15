// importing express for creating router
const express = require('express');
// creating router
const router = express.Router();

// importing profile controllers
const {updateProfile, getAllUserDetails, deleteProfile, updateProfilePicture, getEnrolledCourses, instructorDashboard} = require('../controllers/Profile');

// importing middleware 
const {auth, isStudent, isInstructor} = require('../middlewares/auth');


// -------------------------- profile routes --------------------------
// update profile only for those who are already logged in 
router.put('/updateProfile', auth, updateProfile);
// get user details only for those who are already logged in 
router.get('/getUserDetails', auth, getAllUserDetails);
// delete profile only for those who are already logged in
router.delete('/deleteProfile', auth, deleteProfile);
// update profile picture only for those who are already logged in
router.put('/updateProfilePicture', auth, updateProfilePicture);
// get enrolled courses route for students only
router.get('/getEnrolledCourses', auth, isStudent, getEnrolledCourses);
// get instructor dashbaord
router.get('/instructorDashboard', auth, isInstructor, instructorDashboard);


// exporting router
module.exports = router; 