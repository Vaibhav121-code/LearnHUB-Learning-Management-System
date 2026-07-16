import api from "./api";

export const createQuiz = (data) =>
    api.post("/quizzes", data);

export const getLessonQuiz = (lessonId) =>
    api.get(`/quizzes/lesson/${lessonId}`);

export const getQuizById = (quizId) =>
    api.get(`/quizzes/${quizId}`);

export const updateQuiz = (quizId, data) =>
    api.put(`/quizzes/${quizId}`, data);

export const deleteQuiz = (quizId) =>
    api.delete(`/quizzes/${quizId}`);

export const submitQuiz = (quizId, answers) =>
    api.post(`/quizzes/submit/${quizId}`, { answers });

export const getResult = (attemptId) =>
    api.get(`/quizzes/result/${attemptId}`);

export const getMyResults = () =>
    api.get("/quizzes/my-results");
