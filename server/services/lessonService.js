const Lesson = require("../models/Lesson");
const Course = require("../models/Course");

// Create Lesson
const createLesson = async (lessonData, user) => {

    const {
        title,
        description,
        videoUrl,
        duration,
        order,
        isPreview,
        course
    } = lessonData;

    if (
        !title ||
        !description ||
        !videoUrl ||
        !order ||
        !course
    ) {
        throw new Error("Please provide all required fields.");
    }

    const existingCourse = await Course.findById(course);

    if (!existingCourse) {
        throw new Error("Course not found.");
    }

    if (
        existingCourse.instructor.toString() !== user._id.toString()
    ) {
        throw new Error("You are not authorized.");
    }

    const lesson = await Lesson.create({
        title,
        description,
        videoUrl,
        duration,
        order,
        isPreview,
        course
    });

    return {
        success: true,
        message: "Lesson created successfully.",
        lesson
    };
};

// Get All Lessons of a Course
const getLessonsByCourse = async (courseId) => {

    const lessons = await Lesson.find({
        course: courseId
    }).sort({
        order: 1
    });

    return {
        success: true,
        count: lessons.length,
        lessons
    };
};

// Get Lesson By ID
const getLessonById = async (lessonId) => {

    const lesson = await Lesson.findById(lessonId)
        .populate("course", "title");

    if (!lesson) {
        throw new Error("Lesson not found.");
    }

    return {
        success: true,
        lesson
    };
};

// Update Lesson
const updateLesson = async (
    lessonId,
    lessonData,
    user
) => {

    const lesson = await Lesson.findById(lessonId);

    if (!lesson) {
        throw new Error("Lesson not found.");
    }

    const course = await Course.findById(lesson.course);

    if (
        course.instructor.toString() !== user._id.toString()
    ) {
        throw new Error("You are not authorized.");
    }

    const updatedLesson =
        await Lesson.findByIdAndUpdate(
            lessonId,
            lessonData,
            {
                new: true,
                runValidators: true
            }
        );

    return {
        success: true,
        message: "Lesson updated successfully.",
        lesson: updatedLesson
    };
};

// Delete Lesson
const deleteLesson = async (
    lessonId,
    user
) => {

    const lesson = await Lesson.findById(lessonId);

    if (!lesson) {
        throw new Error("Lesson not found.");
    }

    const course = await Course.findById(
        lesson.course
    );

    if (
        course.instructor.toString() !== user._id.toString()
    ) {
        throw new Error("You are not authorized.");
    }

    await Lesson.findByIdAndDelete(lessonId);

    return {
        success: true,
        message: "Lesson deleted successfully."
    };
};

module.exports = {
    createLesson,
    getLessonsByCourse,
    getLessonById,
    updateLesson,
    deleteLesson
};