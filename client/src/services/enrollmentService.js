import api from "./api";

export const enrollCourse = (courseId) =>
    api.post("/enrollments", { courseId });

export const getMyCourses = () =>
    api.get("/enrollments/my-courses");

export const completeLesson = (lessonId) =>
    api.put(`/enrollments/complete/${lessonId}`);

export const getProgress = (courseId) =>
    api.get(`/enrollments/progress/${courseId}`);

export const unenrollCourse = (courseId) =>
    api.delete(`/enrollments/${courseId}`);
