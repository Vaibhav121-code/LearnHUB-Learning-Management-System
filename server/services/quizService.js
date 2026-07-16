const Quiz = require("../models/Quiz");
const QuizAttempt = require("../models/QuizAttempt");
const Lesson = require("../models/Lesson");
const Course = require("../models/Course");

// ================= CREATE QUIZ =================

const createQuiz = async (quizData, user) => {

    const {
        title,
        lesson,
        questions,
        passingMarks,
        timeLimit
    } = quizData;

    if (!title || !lesson || !questions || questions.length === 0) {
        throw new Error("Please provide all required fields.");
    }

    const lessonDoc = await Lesson.findById(lesson);

    if (!lessonDoc) {
        throw new Error("Lesson not found.");
    }

    const course = await Course.findById(lessonDoc.course);

    if (!course) {
        throw new Error("Course not found.");
    }

    if (course.instructor.toString() !== user._id.toString()) {
        throw new Error("Not authorized.");
    }

    const quiz = await Quiz.create({
        title,
        lesson,
        questions,
        passingMarks,
        timeLimit
    });

    return {
        success: true,
        message: "Quiz created successfully.",
        quiz
    };

};

// ================= GET QUIZZES OF LESSON =================

const getLessonQuiz = async (lessonId) => {

    const quizzes = await Quiz.find({
        lesson: lessonId
    });

    return {
        success: true,
        count: quizzes.length,
        quizzes
    };

};

// ================= GET QUIZ =================

const getQuizById = async (quizId) => {

    const quiz = await Quiz.findById(quizId)
        .populate("lesson", "title");

    if (!quiz) {
        throw new Error("Quiz not found.");
    }

    return {
        success: true,
        quiz
    };

};

// ================= UPDATE QUIZ =================

const updateQuiz = async (
    quizId,
    quizData,
    user
) => {

    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
        throw new Error("Quiz not found.");
    }

    const lesson = await Lesson.findById(quiz.lesson);

    const course = await Course.findById(lesson.course);

    if (course.instructor.toString() !== user._id.toString()) {
        throw new Error("Not authorized.");
    }

    const updatedQuiz = await Quiz.findByIdAndUpdate(
        quizId,
        quizData,
        {
            new: true,
            runValidators: true
        }
    );

    return {
        success: true,
        message: "Quiz updated successfully.",
        quiz: updatedQuiz
    };

};

// ================= DELETE QUIZ =================

const deleteQuiz = async (
    quizId,
    user
) => {

    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
        throw new Error("Quiz not found.");
    }

    const lesson = await Lesson.findById(quiz.lesson);

    const course = await Course.findById(lesson.course);

    if (course.instructor.toString() !== user._id.toString()) {
        throw new Error("Not authorized.");
    }

    await Quiz.findByIdAndDelete(quizId);

    return {
        success: true,
        message: "Quiz deleted successfully."
    };

};

// ================= SUBMIT QUIZ =================

const submitQuiz = async (
    quizId,
    answers,
    studentId
) => {

    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
        throw new Error("Quiz not found.");
    }

    let score = 0;

    let totalMarks = 0;

    quiz.questions.forEach((question) => {
        totalMarks += question.marks;
    });

    quiz.questions.forEach((question, index) => {

        const studentAnswer = answers.find(
            ans => ans.questionIndex === index
        );

        if (
            studentAnswer &&
            studentAnswer.selectedOption === question.correctAnswer
        ) {
            score += question.marks;
        }

    });

    const percentage = Math.round(
        (score / totalMarks) * 100
    );

    const passed = percentage >= quiz.passingMarks;

    const attempt = await QuizAttempt.create({

        student: studentId,

        quiz: quizId,

        answers,

        score,

        percentage,

        passed

    });

    return {

        success: true,

        message: "Quiz submitted successfully.",

        attempt

    };

};

// ================= RESULT =================

const getResult = async (
    attemptId,
    studentId
) => {

    const attempt = await QuizAttempt.findById(
        attemptId
    )
        .populate("quiz", "title");

    if (!attempt) {
        throw new Error("Attempt not found.");
    }

    if (
        attempt.student.toString() !== studentId.toString()
    ) {
        throw new Error("Not authorized.");
    }

    return {

        success: true,

        attempt

    };

};

// ================= MY RESULTS =================

const getMyResults = async (
    studentId
) => {

    const attempts =
        await QuizAttempt.find({

            student: studentId

        }).populate("quiz", "title");

    return {

        success: true,

        count: attempts.length,

        attempts

    };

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