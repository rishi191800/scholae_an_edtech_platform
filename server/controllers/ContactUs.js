// importing mailSender for sending email
const mailSender = require('../utils/mailSender');
// importing contact us email template
const { contactUsEmail } = require('../mail/templates/contactFormEmail');
// importing ContactMessage model
const ContactMessage = require('../models/ContactMessage');
// importing User model
const User = require('../models/User');


// creating function contactUs
exports.createContactMessage = async (req, res) => {
    try {
        // fetching contact us data
        const { firstName, lastName, email, countryCode, phone, topic, message } = req.body;
        // validating data
        if (!firstName || !lastName || !email || !countryCode || !phone || !topic || !message) {
            return res.status(401).json({
                success: false,
                message: "All fields are required"
            });
        }
        // create contact message
        const contactMessage = await ContactMessage.create({ firstName, lastName, email, countryCode, phone, topic, message, createdAt: Date.now() });
        // validating contact message
        if (!contactMessage) {
            return res.status(401).json({
                success: false,
                message: "Unable to create contact message"
            });
        }
        // sending email
        const mailResponse = await mailSender(email, "You data send successfully", contactUsEmail(email, firstName, lastName, message, phone, countryCode));
        // validating mailResponse
        if (!mailResponse) {
            return res.status(401).json({
                success: false,
                message: "Unable to send email"
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Your message send successfully",
            data: contactMessage,
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to get contact us data",
            error: error.message
        })
    }
}

// creating a function to update contact message
exports.updateContactMessage = async (req, res) => {
    try {
        // fetching id from body
        const { contactMessageId, status } = req.body;
        // console.log(contactMessageId, status);
        // fetching user id
        const { id } = req.user;
        // fetching user data
        const userDetails = await User.findById({ _id: id }, { accountType: "Admin" });
        // validating user data
        if (userDetails.accountType !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "You are not an Admin",
            })
        }
        // validating data
        if (!contactMessageId || !status) {
            return res.status(401).json({
                success: false,
                message: "Contact message ID and status is required",
            })
        }
        // fetching contact message form data base
        const contactMessage = await ContactMessage.findById({ _id: contactMessageId });
        // validating contact message
        if (!contactMessage) {
            return res.status(401).json({
                success: false,
                message: "Unable to find contact message",
            })
        }
        // updating contact message
        const updatedContactMessage = await ContactMessage.findByIdAndUpdate({ _id: contactMessageId }, { status: status, updatedAt: Date.now() }, { returnDocument: "after" });
        // validating updated contact message
        if (!updatedContactMessage) {
            return res.status(401).json({
                success: false,
                message: "Unable to update contact message",
            })
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Contact message updated successfully",
            data: updatedContactMessage,
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to update contact us data",
            error: error.message
        })
    }
}

// creating a function to delete contact message
exports.deleteContactMessage = async (req, res) => {
    try {
        // fetching contact message id from body
        const { contactMessageId } = req.body;
        // fetching user id
        const { id } = req.user;
        // validating data
        if (!contactMessageId) {
            return res.status(401).json({
                success: false,
                message: "Contact message ID is required",
            })
        }
        // fetching user data
        const userDetails = await User.findById({ _id: id });
        // validating user data
        if (userDetails.accountType !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "You are not an Admin",
            })
        }
        // fetching contact message form data base
        const contactMessage = await ContactMessage.findById({ _id: contactMessageId });
        // validating contact message
        if (!contactMessage) {
            return res.status(401).json({
                success: false,
                message: "Unable to find contact message",
            })
        }
        // deleting contact message
        const deletedContactMessage = await ContactMessage.findByIdAndDelete({ _id: contactMessageId });
        // validating deleted contact message
        if (!deletedContactMessage) {
            return res.status(401).json({
                success: false,
                message: "Unable to delete contact message",
            })
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Contact message deleted successfully"
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to delete contact us data",
            error: error.message
        })
    }
}

// creating a function to get all contact messages
exports.getAllContactMessages = async (req, res) => {
    try {
        // fetching user id
        const { id } = req.user;
        // fetching user data
        const userDetails = await User.findById({ _id: id });
        // validating user data
        if (!userDetails || userDetails.accountType !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to access this resource"
            });
        }
        // fetching all contact messages
        const contactMessages = await ContactMessage.find();
        // validating contact messages
        if (!contactMessages) {
            return res.status(401).json({
                success: false,
                message: "Unable to find contact messages",
            })
        }
        // filtering all pending contact message
        const pendingContactMessage = contactMessages.filter((message) => message.status === "Pending");
        // filtering all in progress contact message
        const inProgressContactMessage = contactMessages.filter((message) => message.status === "In Progress");
        // filtering all completed contact message
        const completedContactMessage = contactMessages.filter((message) => message.status === "Resolved");
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Contact messages fetched successfully",
            data: contactMessages, pendingContactMessage, inProgressContactMessage, completedContactMessage
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to get contact messages",
            error: error.message
        })
    }
}