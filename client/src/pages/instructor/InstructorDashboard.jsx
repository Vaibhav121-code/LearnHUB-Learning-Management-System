import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import InstructorStats from "../../components/dashboard/InstructorStats";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getInstructorDashboard } from "../../services/dashboardService";
import { extractErrorMessage, getCourseImage } from "../../utils/helpers";

function InstructorDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const response = await getInstructorDashboard();
                setDashboard(response.data.dashboard);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load dashboard"));
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const courses = dashboard?.courses || [];

    return (
        <DashboardLayout
            title="Instructor dashboard"
            subtitle="Build courses, manage lessons, publish quizzes, and monitor your students."
        >
            {loading ? (
                <Loader label="Loading dashboard" />
            ) : (
                <div className="space-y-8">
                    <InstructorStats dashboard={dashboard} />

                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-2xl font-black text-slate-950">
                                    Your courses
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Edit course information, lessons, and quizzes.
                                </p>
                            </div>
                            <Link
                                to="/instructor/courses/new"
                                className="rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-black text-white transition hover:bg-blue-700"
                            >
                                Create course
                            </Link>
                        </div>

                        <div className="mt-6 grid gap-5 lg:grid-cols-2">
                            {courses.length > 0 ? (
                                courses.map((course) => (
                                    <article
                                        key={course._id}
                                        className="grid gap-4 rounded-lg border border-slate-200 p-4 sm:grid-cols-[120px_1fr]"
                                    >
                                        <img
                                            src={getCourseImage(course)}
                                            alt={course.title}
                                            className="h-28 w-full rounded-lg object-cover sm:w-28"
                                        />
                                        <div>
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                                                        {course.category}
                                                    </p>
                                                    <h3 className="mt-1 text-lg font-black text-slate-950">
                                                        {course.title}
                                                    </h3>
                                                </div>
                                                <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                                                    course.isPublished
                                                        ? "bg-emerald-50 text-emerald-700"
                                                        : "bg-amber-50 text-amber-700"
                                                }`}
                                                >
                                                    {course.isPublished ? "Published" : "Draft"}
                                                </span>
                                            </div>
                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                                                {course.description}
                                            </p>
                                            <div className="mt-4 flex flex-wrap gap-2">
                                                <Link
                                                    to={`/instructor/courses/${course._id}/edit`}
                                                    className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-bold text-white transition hover:bg-slate-700"
                                                >
                                                    Edit
                                                </Link>
                                                <Link
                                                    to={`/instructor/courses/${course._id}/lessons`}
                                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                                                >
                                                    Lessons
                                                </Link>
                                                <Link
                                                    to={`/courses/${course._id}`}
                                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                                                >
                                                    Preview
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                ))
                            ) : (
                                <div className="rounded-lg bg-slate-50 p-8 text-center lg:col-span-2">
                                    <h3 className="text-xl font-black text-slate-950">
                                        No courses yet
                                    </h3>
                                    <p className="mt-2 text-slate-600">
                                        Create your first course to start building curriculum.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            )}
        </DashboardLayout>
    );
}

export default InstructorDashboard;
