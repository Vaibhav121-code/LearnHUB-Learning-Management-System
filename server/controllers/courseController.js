const courseService = require("../services/courseService");

// Create
const createCourse = async (req, res) => {

    try {

        const response = await courseService.createCourse(
            req.body,
            req.user._id
        );

        res.status(201).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

// Get All
const getAllCourses = async (req, res) => {

    try {

        const response = await courseService.getAllCourses();

        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get By ID
const getCourseById = async (req, res) => {

    try {

        const response = await courseService.getCourseById(req.params.id);

        res.status(200).json(response);

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }

};

// Update
const updateCourse = async (req, res) => {

    try {

        const response = await courseService.updateCourse(
            req.params.id,
            req.body,
            req.user
        );

        res.status(200).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

// Delete
const deleteCourse = async (req, res) => {

    try {

        const response = await courseService.deleteCourse(
            req.params.id,
            req.user
        );

        res.status(200).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};