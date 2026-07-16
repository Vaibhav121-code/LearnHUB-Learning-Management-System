import api from "./api";

export const createLesson = (data) =>
    api.post("/lessons", data);

export const getLessonsByCourse = (courseId) =>
    api.get(`/lessons/course/${courseId}`);

export const getLessonById = (lessonId) =>
    api.get(`/lessons/${lessonId}`);

export const updateLesson = (lessonId, data) =>
    api.put(`/lessons/${lessonId}`, data);

export const deleteLesson = (lessonId) =>
    api.delete(`/lessons/${lessonId}`);
