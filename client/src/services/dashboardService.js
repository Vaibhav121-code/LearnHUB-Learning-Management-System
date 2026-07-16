import api from "./api";

export const getStudentDashboard = () =>
    api.get("/dashboard/student");

export const getInstructorDashboard = () =>
    api.get("/dashboard/instructor");

export const getAdminDashboard = () =>
    api.get("/dashboard/admin");
