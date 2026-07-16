const User = require("../models/User");
const Course = require("../models/Course");
const Lesson = require("../models/Lesson");
const Enrollment = require("../models/Enrollment");
const Quiz = require("../models/Quiz");
const QuizAttempt = require("../models/QuizAttempt");

// ================= STUDENT DASHBOARD =================

const studentDashboard = async (studentId) => {

    const enrollments = await Enrollment.find({
        student: studentId
    }).populate("course");

    const quizAttempts = await QuizAttempt.find({
        student: studentId
    });

    let completedLessons = 0;
    let averageScore = 0;

    enrollments.forEach((enrollment) => {
        completedLessons += enrollment.completedLessons.length;
    });

    if (quizAttempts.length > 0) {

        const total = quizAttempts.reduce(
            (sum, attempt) => sum + attempt.percentage,
            0
        );

        averageScore = Math.round(total / quizAttempts.length);

    }

    return {

        success: true,

        dashboard: {

            enrolledCourses: enrollments.length,

            completedLessons,

            quizzesAttempted: quizAttempts.length,

            averageScore,

            enrollments

        }

    };

};

// ================= INSTRUCTOR DASHBOARD =================

const instructorDashboard = async (instructorId) => {

    const courses = await Course.find({
        instructor: instructorId
    });

    const courseIds = courses.map(course => course._id);

    const lessons = await Lesson.find({
        course: { $in: courseIds }
    });

    const quizzes = await Quiz.find({
        lesson: {
            $in: lessons.map(lesson => lesson._id)
        }
    });

    const enrollments = await Enrollment.find({
        course: {
            $in: courseIds
        }
    });

    return {

        success: true,

        dashboard: {

            totalCourses: courses.length,

            totalLessons: lessons.length,

            totalQuizzes: quizzes.length,

            totalStudents: enrollments.length,

            courses

        }

    };

};

// ================= ADMIN DASHBOARD =================

const adminDashboard = async () => {

    const users = await User.countDocuments();

    const students = await User.countDocuments({
        role: "student"
    });

    const instructors = await User.countDocuments({
        role: "instructor"
    });

    const courses = await Course.countDocuments();

    const lessons = await Lesson.countDocuments();

    const quizzes = await Quiz.countDocuments();

    const enrollments = await Enrollment.countDocuments();

    return {

        success: true,

        dashboard: {

            users,

            students,

            instructors,

            courses,

            lessons,

            quizzes,

            enrollments

        }

    };

};

module.exports = {

    studentDashboard,

    instructorDashboard,

    adminDashboard

};