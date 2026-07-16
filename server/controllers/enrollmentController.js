const enrollmentService = require("../services/enrollmentService");

// Enroll Student
const enrollCourse = async (req, res) => {

    try {

        const response = await enrollmentService.enrollCourse(
            req.body.courseId,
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

// My Courses
const getMyCourses = async (req, res) => {

    try {

        const response = await enrollmentService.getMyCourses(
            req.user._id
        );

        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Complete Lesson
const completeLesson = async (req, res) => {

    try {

        const response =
            await enrollmentService.completeLesson(
                req.params.lessonId,
                req.user._id
            );

        res.status(200).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

// Progress
const getProgress = async (req, res) => {

    try {

        const response =
            await enrollmentService.getProgress(
                req.params.courseId,
                req.user._id
            );

        res.status(200).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

// Unenroll
const unenrollCourse = async (req, res) => {

    try {

        const response =
            await enrollmentService.unenrollCourse(
                req.params.courseId,
                req.user._id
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
    enrollCourse,
    getMyCourses,
    completeLesson,
    getProgress,
    unenrollCourse
};