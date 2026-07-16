const quizService = require("../services/quizService");

// Create Quiz
const createQuiz = async (req, res) => {
    try {
        const response = await quizService.createQuiz(req.body, req.user);
        res.status(201).json(response);
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get Lesson Quizzes
const getLessonQuiz = async (req, res) => {
    try {
        const response = await quizService.getLessonQuiz(req.params.lessonId);
        res.status(200).json(response);
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

// Get Quiz
const getQuizById = async (req, res) => {
    try {
        const response = await quizService.getQuizById(req.params.id);
        res.status(200).json(response);
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

// Update Quiz
const updateQuiz = async (req, res) => {
    try {
        const response = await quizService.updateQuiz(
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

// Delete Quiz
const deleteQuiz = async (req, res) => {

    try {

        const response = await quizService.deleteQuiz(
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

// Submit Quiz
const submitQuiz = async (req, res) => {

    try {

        const response = await quizService.submitQuiz(

            req.params.quizId,

            req.body.answers,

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

// Result
const getResult = async (req, res) => {

    try {

        const response = await quizService.getResult(
            req.params.attemptId,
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

// My Results
const getMyResults = async (req, res) => {

    try {

        const response = await quizService.getMyResults(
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

    createQuiz,

    getLessonQuiz,

    getQuizById,

    updateQuiz,

    deleteQuiz,

    submitQuiz,

    getResult,

    getMyResults

};