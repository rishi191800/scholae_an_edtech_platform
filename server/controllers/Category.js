// importing category schema
const Category = require('../models/Category');
// importing course schema
const Course = require('../models/Course');


// creating a function named createCategory
exports.createCategory = async (req, res) => {
    try {
        // fetching name and description of category
        const { name, description } = req.body;
        // validating data
        if (!name || !description) {
            return res.status(401).json({
                success: false,
                message: "All fields are required"
            });
        }
        // create entry in db
        const categoryDetails = await Category.create({ name, description });
        // if category unable to create
        if (!categoryDetails) {
            return res.status(401).json({
                success: false,
                message: "Unable to create category"
            });
        }
        // all things are done now return res 200
        return res.status(200).json({
            success: true,
            message: "Category created successfully",
            data: categoryDetails
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to create category",
            error: error.message
        })
    }
}


// creating a function to updateCategory 
exports.updateCategory = async (req, res) => {
    try {
        // fetching category id
        const { categoryId, name, description } = req.body;
        // validating category id
        if (!categoryId || !name || !description) {
            return res.status(401).json({
                success: false,
                message: "All fields are required"
            });
        }
        // fetching category data
        const categoryDetails = await Category.findById({ _id: categoryId }, { courses: true, name: true, description: true }).populate('courses').exec();
        // validating category data
        if (!categoryDetails) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }
        // now updating category details
        const updatedCategoryData = await Category.findByIdAndUpdate({ _id: categoryId }, { name: name, description: description }, { returnDocument: 'after' }).populate('courses').exec();
        // if unable to update
        if (!updatedCategoryData) {
            return res.status(402).json({
                success: false,
                message: "Unable to update category",
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: updatedCategoryData
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to edit category",
            error: error.message
        })
    }
}


// creating a function to deleteCategory
exports.deleteCategory = async (req, res) => {
    try {
        // fetching category id from body
        const { categoryId } = req.body;
        const { id } = req.user;
        // console.log("categoryId is ", categoryId);
        // console.log("user id is ", id);
        // validating category id and user id
        if (!categoryId || !id) {
            return res.status(401).json({
                success: false,
                message: "invalid category or user"
            });
        }
        // fetching category details
        const categoryDetails = await Category.findById({ _id: categoryId }, { courses: true, name: true, description: true }).populate('courses').exec();
        // validating category details
        if (!categoryDetails) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }
        // extracting courses id for deleting those courses 
        const allCourses = categoryDetails.courses;
        // now deleting courses inside the category
        await Category.findByIdAndUpdate({ _id: categoryId }, { $pullAll: { courses: allCourses } }, { returnDocument: 'after' }).exec();
        // now delete category
        await Category.findByIdAndDelete({ _id: categoryId });
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "Category deleted successfully",
            data: allCourses
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Inter server error while deleting category"
        })
    }
}

// creating a function named getAllCategories
exports.getAllCategories = async (req, res) => {
    try {
        // find all categories
        const allCategories = await Category.find({}, { name: true, description: true, courses: true }).populate({ path: "courses", populate: { path: "instructor" } }).exec();
        // if unable to find all categories
        if (!allCategories) {
            return res.status(403).json({
                success: false,
                message: "Unable to fetch all categories"
            });
        }
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "All categories fetched successfully",
            data: allCategories
        });
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to get all categories",
            error: error.message
        });
    }
}


// creating a function categoryPageDetails
exports.categoryPageDetails = async (req, res) => {
    try {
        // fetching category id
        const { categoryId } = req.body;
        // validating category id
        if (!categoryId) {
            return res.status(401).json({
                success: false,
                message: "category id not found"
            });
        }
        // fetching courses for specific category id
        const categoryCourses = await Category.findById({ _id: categoryId }).populate({ path: "courses", populate: { path: "courseContent", populate: { path: "subSection" } }, match: { status: "Published" } }).exec();
        // validating courses
        if (!categoryCourses) {
            return res.status(401).json({
                success: false,
                message: "courses not found based on category"
            });
        }

        // if category Courses is empty
        if (categoryCourses.courses.length === 0) {
            // console.log("No courses found for the selected category");
            return res.status(401).json({
                success: false,
                message: "No courses found in this category"
            });
        }

        // get courses for different category
        const differentCategory = await Category.find({ _id: { $ne: categoryId } }).populate('courses').exec();
        // validating courses
        if (!differentCategory) {
            return res.status(401).json({
                success: false,
                message: "Unable to fetched different courses"
            });
        }
        // get all categories
        const allCategories = await Category.find().populate({ path: "courses", populate: { path: "instructor" }, match: { status: "Published" } }).exec();
        // validating all categories
        if (!allCategories) {
            return res.status(401).json({
                success: false,
                message: "Unable to fetched all categories"
            });
        }
        // get all published courses
        const allCourses = allCategories.flatMap((category) => category.courses);
        // get top selling courses
        const topSellingCourses = allCourses.sort((a, b) => b.sold - a.sold).slice(0, 10)
        // now all things are done return res 200
        return res.status(200).json({
            success: true,
            message: "category page details fetched successfully",
            data: { differentCategory, categoryCourses, topSellingCourses }
        })
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error unable to get catetgory page details",
            error: error.message
        });
    }
}