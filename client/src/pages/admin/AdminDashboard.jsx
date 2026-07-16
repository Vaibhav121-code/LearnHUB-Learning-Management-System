import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import AdminStats from "../../components/dashboard/AdminStats";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getAllCourses } from "../../services/courseService";
import { getAdminDashboard } from "../../services/dashboardService";
import { extractErrorMessage, formatDate, getCourseImage } from "../../utils/helpers";

function AdminDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [dashboardResponse, coursesResponse] = await Promise.all([
                    getAdminDashboard(),
                    getAllCourses()
                ]);

                setDashboard(dashboardResponse.data.dashboard);
                setCourses(coursesResponse.data.courses || []);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load admin dashboard"));
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const latestCourses = [...courses]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5);

    return (
        <DashboardLayout
            title="Admin dashboard"
            subtitle="Monitor platform activity across users, courses, lessons, quizzes, and enrollments."
        >
            {loading ? (
                <Loader label="Loading admin dashboard" />
            ) : (
                <div className="space-y-8">
                    <AdminStats dashboard={dashboard} />

                    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h2 className="text-2xl font-black text-slate-950">
                                        Latest courses
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Recently created course records.
                                    </p>
                                </div>
                                <Link
                                    to="/admin/courses"
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-black text-white transition hover:bg-blue-700"
                                >
                                    View all
                                </Link>
                            </div>

                            <div className="mt-6 space-y-4">
                                {latestCourses.length > 0 ? (
                                    latestCourses.map((course) => (
                                        <article
                                            key={course._id}
                                            className="grid gap-4 rounded-lg border border-slate-200 p-4 sm:grid-cols-[100px_1fr]"
                                        >
                                            <img
                                                src={getCourseImage(course)}
                                                alt={course.title}
                                                className="h-24 w-full rounded-lg object-cover sm:w-24"
                                            />
                                            <div>
                                                <div className="flex flex-wrap items-start justify-between gap-3">
                                                    <div>
                                                        <h3 className="font-black text-slate-950">
                                                            {course.title}
                                                        </h3>
                                                        <p className="mt-1 text-sm text-slate-600">
                                                            {course.category}
                                                        </p>
                                                    </div>
                                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                                                        {formatDate(course.createdAt)}
                                                    </span>
                                                </div>
                                                <p className="mt-2 text-sm text-slate-500">
                                                    Instructor: {course.instructor?.name || "Unknown"}
                                                </p>
                                            </div>
                                        </article>
                                    ))
                                ) : (
                                    <p className="rounded-lg bg-slate-50 p-6 text-center text-slate-600">
                                        No courses have been created yet.
                                    </p>
                                )}
                            </div>
                        </section>

                        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-2xl font-black text-slate-950">User mix</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Role distribution from the admin API.
                            </p>

                            <div className="mt-6 space-y-4">
                                {[
                                    ["Students", dashboard?.students || 0, "bg-emerald-500"],
                                    ["Instructors", dashboard?.instructors || 0, "bg-amber-500"],
                                    [
                                        "Admins",
                                        Math.max((dashboard?.users || 0) - (dashboard?.students || 0) - (dashboard?.instructors || 0), 0),
                                        "bg-blue-500"
                                    ]
                                ].map(([label, value, color]) => (
                                    <div key={label}>
                                        <div className="flex justify-between text-sm font-bold text-slate-700">
                                            <span>{label}</span>
                                            <span>{value}</span>
                                        </div>
                                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className={`h-full ${color}`}
                                                style={{
                                                    width: `${dashboard?.users ? (value / dashboard.users) * 100 : 0}%`
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </aside>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}

export default AdminDashboard;
