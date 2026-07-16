const lessonService = require("../services/lessonService");

// Create Lesson
const createLesson = async (req, res) => {
    try {

        const response = await lessonService.createLesson(
            req.body,
            req.user
        );

        res.status(201).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

// Get Lessons By Course
const getLessonsByCourse = async (req, res) => {

    try {

        const response =
            await lessonService.getLessonsByCourse(
                req.params.courseId
            );

        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get Lesson By Id
const getLessonById = async (req, res) => {

    try {

        const response =
            await lessonService.getLessonById(
                req.params.id
            );

        res.status(200).json(response);

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }

};

// Update Lesson
const updateLesson = async (req, res) => {

    try {

        const response =
            await lessonService.updateLesson(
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

// Delete Lesson
const deleteLesson = async (req, res) => {

    try {

        const response =
            await lessonService.deleteLesson(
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
    createLesson,
    getLessonsByCourse,
    getLessonById,
    updateLesson,
    deleteLesson
};