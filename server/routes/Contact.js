// importing express to create router
const express = require('express');
// creating router
const router = express.Router();

// importing middleware
const { auth, isStudentOrInstructor, isAdmin } = require('../middlewares/auth');
// importing contact us controllers
const { createContactMessage, updateContactMessage, getAllContactMessages, deleteContactMessage } = require('../controllers/ContactUs');

// -------------------------- routes for contact us --------------------------
router.post('/createContactMessage', createContactMessage);
router.post('/updateContactMessage', auth, isAdmin, updateContactMessage);
router.get('/getAllContactMessages', auth, isAdmin, getAllContactMessages);
router.delete('/deleteContactMessage', auth, isAdmin, deleteContactMessage);

// exporting router
module.exports = router;