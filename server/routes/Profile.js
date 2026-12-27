// importing express for creating router
const express = require('express');
// creating router
const router = express.Router();

// importing profile controllers
const {updateProfile, getAllUserDetails, deleteProfile, updateProfilePicture, getEnrolledCourses, instructorDashboard, adminDashboard, changeUserStatus, getAdminSettings, updateAdminSettings, getMaintenanceStatus} = require('../controllers/Profile');

// importing middleware 
const {auth, isStudent, isInstructor, isAdmin, isAdminOrInstructor, isStudentOrInstructor, isStudentOrInstructorOrAdmin} = require('../middlewares/auth');

// importing query controller
const { createQuery, updateQuery, getAllQuery } = require('../controllers/Query');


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
// get instructor dashboard
router.get('/instructorDashboard', auth, isInstructor, instructorDashboard);
// get admin dashboard
router.get('/adminDashboard', auth, isAdmin, adminDashboard);
// change user status
router.post("/changeUserStatus", auth, isAdmin, changeUserStatus);
// get public maintenance mode status (accessible without login)
router.get("/getMaintenanceStatus", getMaintenanceStatus);
// get admin settings
router.get("/getAdminSetting", auth, isAdmin, getAdminSettings);
// update admin settings
router.put("/updateAdminSetting", auth, isAdmin, updateAdminSettings);



// --------------------------- routes for query --------------------------
// route for creating a query only for those who are logged in
router.post('/createQuery', auth, isStudentOrInstructor, createQuery);
// route for updating a query only for those who are logged in
router.post('/updateQuery', auth, isStudentOrInstructorOrAdmin, updateQuery);
// route for getting all query only for those who are logged in
router.get('/getAllQuery', auth, getAllQuery);


// exporting router
module.exports = router;