// importing query schema
const Query = require('../models/Query');
// importing user schema
const User = require('../models/User');


// creating a function to create new query
exports.createQuery = async (req, res) => {
    try {
        // fetching query details
        const { title, query } = req.body;
        // fetching student id
        const { id } = req.user;
        // validating details
        if (!title || !query || !id) {
            return res.status(404).json({
                success: false,
                message: "All fields are required"
            });
        }
        // checking if query already exists
        const existingQuery = await Query.findOne({ user: id }, { status: "Open" });
        // validating if query exists
        if (existingQuery) {
            return res.status(409).json({
                success: false,
                message: "Your query is already open, you can raise new query only after resolving this one."
            });
        }
        // creating new query
        const queryDetails = await Query.create({ title, query, user: id });
        // validating query
        if (!queryDetails) {
            return res.status(500).json({
                success: false,
                message: "Failed to create query"
            });
        }
        // storing query id in student profile
        const updatedStudentDetails = await User.findByIdAndUpdate({ _id: id }, { $push: { query: queryDetails._id } }, { returnDocument: 'after' }).populate({ path: "query" }).exec();
        // validating updated student details
        if (!updatedStudentDetails) {
            return res.status(500).json({
                success: false,
                message: "Failed to update student details"
            });
        }
        // sending response
        return res.status(200).json({
            success: true,
            message: "Query created successfully",
            data: updatedStudentDetails, updatedStudentDetails
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}


// creating a function to update query
exports.updateQuery = async (req, res) => {
    try {
        // fetching query data
        const { queryId } = req.body;
        const { title = "", query = "" } = req.body;
        const { id } = req.user;
        // validating query data
        if (!queryId || !id) {
            return res.status(404).json({
                success: false,
                message: "All details are required"
            });
        }
        // fetching student or instructor details
        const studentDetails = await User.findOne({ _id: id }).populate({ path: "additionalDetails" }).exec();
        // fetching admin details
        const adminDetails = await User.findOne({ _id: id }).populate({ path: "additionalDetails" }).exec();
        // checking if query exists
        const existingQuery = await Query.findById({ _id: queryId });
        // validating data 
        if (!existingQuery) {
            return res.status(404).json({
                success: false,
                message: "Query not found"
            });
        }
        // now update the query
        let updatedQuery = null;
        // query is updated by student
        if (studentDetails.accountType === "Student") {
            updatedQuery = await Query.findByIdAndUpdate({ _id: queryId }, { title: title, query, createdAt: Date.now() }, { returnDocument: 'after' }).populate({ path: "user", populate: { path: "additionalDetails" } }).exec();
        }
        // query is updated by admin
        if (adminDetails.accountType === "Admin") {
            if (existingQuery.status === "Resolved") {
                updatedQuery = await Query.findByIdAndUpdate({ _id: queryId }, { updatedAt: Date.now(), status: "Open" }, { returnDocument: 'after' });
            }
            else {
                updatedQuery = await Query.findByIdAndUpdate({ _id: queryId }, { updatedAt: Date.now(), status: "Resolved" }, { returnDocument: 'after' });
            }
        }
        // validating updateQuery
        if (!updatedQuery) {
            return res.status(500).json({
                success: false,
                message: "Failed to update query"
            });
        }
        // sending response
        return res.status(200).json({
            success: true,
            message: "Query updated successfully",
            data: updatedQuery
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}


// creating a function to get all query
exports.getAllQuery = async (req, res) => {
    try {
        // fetching user id
        const { id } = req.user;
        // validating user id
        if (!id) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        // fetching user details to find if user is a student or Instructor or admin
        const userDetails = await User.findOne({ _id: id }).populate({ path: "additionalDetails" }).exec();
        let allQuery = null;
        // fetching all query
        // checking that if user is student, Instructor or admin
        if (userDetails && (userDetails.accountType === "Student" || userDetails.accountType === "Instructor")) {
            allQuery = await Query.find({ user: id }).populate({ path: "user", populate: { path: "additionalDetails" } }).exec();
        }
        else {
            allQuery = await Query.find().populate({ path: "user", populate: { path: "additionalDetails" } }).exec();
        }
        // validating allQuery
        if (!allQuery) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch all queries"
            });
        }
        // sending response
        return res.status(200).json({
            success: true,
            message: "All queries fetched successfully",
            data: allQuery
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}