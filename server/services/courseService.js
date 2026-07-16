const Course = require("../models/Course");

// Create Course
const createCourse = async (courseData, instructorId) => {
    const { title, description, category, thumbnail } = courseData;

    if (!title || !description || !category) {
        throw new Error("Please provide all required fields.");
    }

    const course = await Course.create({
        title,
        description,
        category,
        thumbnail,
        instructor: instructorId
    });

    return {
        success: true,
        message: "Course created successfully.",
        course
    };
};

// Get All Courses
const getAllCourses = async () => {

    const courses = await Course.find()
        .populate("instructor", "name email");

    return {
        success: true,
        count: courses.length,
        courses
    };
};

// Get Course By ID
const getCourseById = async (courseId) => {

    const course = await Course.findById(courseId)
        .populate("instructor", "name email");

    if (!course) {
        throw new Error("Course not found.");
    }

    return {
        success: true,
        course
    };
};

// Update Course
const updateCourse = async (courseId, courseData, user) => {

    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found.");
    }

    if (course.instructor.toString() !== user._id.toString()) {
        throw new Error("You are not authorized to update this course.");
    }

    const updatedCourse = await Course.findByIdAndUpdate(
        courseId,
        courseData,
        {
            new: true,
            runValidators: true
        }
    ).populate("instructor", "name email");

    return {
        success: true,
        message: "Course updated successfully.",
        course: updatedCourse
    };
};

// Delete Course
const deleteCourse = async (courseId, user) => {

    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found.");
    }

    if (course.instructor.toString() !== user._id.toString()) {
        throw new Error("You are not authorized to delete this course.");
    }

    await Course.findByIdAndDelete(courseId);

    return {
        success: true,
        message: "Course deleted successfully."
    };
};

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};