import api from "./api";

export const getAllCourses = () =>
    api.get("/courses");

export const getCourseById = (courseId) =>
    api.get(`/courses/${courseId}`);

export const createCourse = (data) =>
    api.post("/courses", data);

export const updateCourse = (courseId, data) =>
    api.put(`/courses/${courseId}`, data);

export const deleteCourse = (courseId) =>
    api.delete(`/courses/${courseId}`);
