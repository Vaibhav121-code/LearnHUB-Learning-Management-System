import { Routes, Route } from "react-router-dom";

import Home from "../pages/common/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Courses from "../pages/common/Courses";
import CourseDetails from "../pages/common/CourseDetails";
import NotFound from "../pages/common/NotFound";

import StudentDashboard from "../pages/student/StudentDashboard";
import MyCourses from "../pages/student/MyCourses";
import LessonPlayer from "../pages/student/LessonPlayer";
import QuizPage from "../pages/student/QuizPage";
import InstructorDashboard from "../pages/instructor/InstructorDashboard";
import CreateCourse from "../pages/instructor/CreateCourse";
import EditCourse from "../pages/instructor/EditCourse";
import ManageLessons from "../pages/instructor/ManageLessons";
import ManageQuiz from "../pages/instructor/ManageQuiz";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageCourses from "../pages/admin/ManageCourses";
import ManageUsers from "../pages/admin/ManageUsers";

import ProtectedRoute from "../components/common/ProtectedRoute";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
                path="/student/dashboard"
                element={
                    <ProtectedRoute role="student">
                        <StudentDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/student/courses"
                element={
                    <ProtectedRoute role="student">
                        <MyCourses />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/student/lessons/:lessonId"
                element={
                    <ProtectedRoute role="student">
                        <LessonPlayer />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/student/quizzes/:quizId"
                element={
                    <ProtectedRoute role="student">
                        <QuizPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/instructor/dashboard"
                element={
                    <ProtectedRoute role="instructor">
                        <InstructorDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/instructor/courses/new"
                element={
                    <ProtectedRoute role="instructor">
                        <CreateCourse />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/instructor/courses/:courseId/edit"
                element={
                    <ProtectedRoute role="instructor">
                        <EditCourse />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/instructor/courses/:courseId/lessons"
                element={
                    <ProtectedRoute role="instructor">
                        <ManageLessons />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/instructor/lessons/:lessonId/quiz"
                element={
                    <ProtectedRoute role="instructor">
                        <ManageQuiz />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/dashboard"
                element={
                    <ProtectedRoute role="admin">
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/courses"
                element={
                    <ProtectedRoute role="admin">
                        <ManageCourses />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/users"
                element={
                    <ProtectedRoute role="admin">
                        <ManageUsers />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;
