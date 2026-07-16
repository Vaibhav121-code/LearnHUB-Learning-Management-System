const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");
const Lesson = require("../models/Lesson");

// ================= Enroll Student =================

const enrollCourse = async (courseId, studentId) => {

    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found.");
    }

    const alreadyEnrolled =
        await Enrollment.findOne({
            student: studentId,
            course: courseId
        });

    if (alreadyEnrolled) {
        throw new Error("Already enrolled.");
    }

    const enrollment =
        await Enrollment.create({

            student: studentId,

            course: courseId,

            completedLessons: [],

            progress: 0

        });

    return {

        success: true,

        message: "Enrollment successful.",

        enrollment

    };

};

// ================= My Courses =================

const getMyCourses = async (studentId) => {

    const enrollments =
        await Enrollment.find({
            student: studentId
        })

            .populate({

                path: "course",

                populate: {

                    path: "instructor",

                    select: "name email"

                }

            });

    return {

        success: true,

        count: enrollments.length,

        enrollments

    };

};

// ================= Complete Lesson =================

const completeLesson = async (

    lessonId,

    studentId

) => {

    const lesson =
        await Lesson.findById(lessonId);

    if (!lesson) {
        throw new Error("Lesson not found.");
    }

    const enrollment =
        await Enrollment.findOne({

            student: studentId,

            course: lesson.course

        });

    if (!enrollment) {
        throw new Error("Not enrolled.");
    }

    const alreadyCompleted =
        enrollment.completedLessons.includes(
            lessonId
        );

    if (!alreadyCompleted) {

        enrollment.completedLessons.push(
            lessonId
        );

    }

    const totalLessons =
        await Lesson.countDocuments({

            course: lesson.course

        });

    enrollment.progress =
        Math.round(

            (
                enrollment.completedLessons.length
                /
                totalLessons
            ) * 100

        );

    await enrollment.save();

    return {

        success: true,

        message:
            "Lesson completed.",

        progress:
            enrollment.progress

    };

};

// ================= Progress =================

const getProgress = async (

    courseId,

    studentId

) => {

    const enrollment =
        await Enrollment.findOne({

            student: studentId,

            course: courseId

        })

            .populate(
                "completedLessons",
                "title order"
            );

    if (!enrollment) {

        throw new Error(
            "Enrollment not found."
        );

    }

    return {

        success: true,

        progress:
            enrollment.progress,

        completedLessons:
            enrollment.completedLessons

    };

};

// ================= Unenroll =================

const unenrollCourse = async (

    courseId,

    studentId

) => {

    const enrollment =
        await Enrollment.findOne({

            student: studentId,

            course: courseId

        });

    if (!enrollment) {

        throw new Error(
            "Enrollment not found."
        );

    }

    await Enrollment.findByIdAndDelete(
        enrollment._id
    );

    return {

        success: true,

        message:
            "Course removed."

    };

};

module.exports = {

    enrollCourse,

    getMyCourses,

    completeLesson,

    getProgress,

    unenrollCourse

};