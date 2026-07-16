import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import StudentStats from "../../components/dashboard/StudentStats";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getStudentDashboard } from "../../services/dashboardService";
import { getCourseImage, extractErrorMessage } from "../../utils/helpers";

function StudentDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const response = await getStudentDashboard();
                setDashboard(response.data.dashboard);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load dashboard"));
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const enrollments = dashboard?.enrollments || [];

    return (
        <DashboardLayout
            title="Student dashboard"
            subtitle="Track your courses, completed lessons, quiz activity, and learning progress."
        >
            {loading ? (
                <Loader label="Loading dashboard" />
            ) : (
                <div className="space-y-8">
                    <StudentStats dashboard={dashboard} />

                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-2xl font-black text-slate-950">
                                    Current courses
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Continue a course or review your progress.
                                </p>
                            </div>
                            <Link
                                to="/courses"
                                className="rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-black text-white transition hover:bg-blue-700"
                            >
                                Browse courses
                            </Link>
                        </div>

                        <div className="mt-6 space-y-4">
                            {enrollments.length > 0 ? (
                                enrollments.slice(0, 5).map((enrollment) => {
                                    const course = enrollment.course;

                                    if (!course) {
                                        return null;
                                    }

                                    return (
                                        <article
                                            key={enrollment._id}
                                            className="grid gap-4 rounded-lg border border-slate-200 p-4 sm:grid-cols-[120px_1fr_auto] sm:items-center"
                                        >
                                            <img
                                                src={getCourseImage(course)}
                                                alt={course.title}
                                                className="h-24 w-full rounded-lg object-cover sm:w-28"
                                            />
                                            <div>
                                                <h3 className="text-lg font-black text-slate-950">
                                                    {course.title}
                                                </h3>
                                                <p className="mt-1 text-sm text-slate-600">
                                                    {course.category}
                                                </p>
                                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                                                    <div
                                                        className="h-full bg-blue-600"
                                                        style={{ width: `${enrollment.progress || 0}%` }}
                                                    />
                                                </div>
                                                <p className="mt-2 text-xs font-bold text-slate-500">
                                                    {enrollment.progress || 0}% complete
                                                </p>
                                            </div>
                                            <Link
                                                to={`/courses/${course._id}`}
                                                className="rounded-lg bg-slate-900 px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-slate-700"
                                            >
                                                Open
                                            </Link>
                                        </article>
                                    );
                                })
                            ) : (
                                <div className="rounded-lg bg-slate-50 p-8 text-center">
                                    <h3 className="text-xl font-black text-slate-950">
                                        No enrollments yet
                                    </h3>
                                    <p className="mt-2 text-slate-600">
                                        Browse the catalog and enroll in your first course.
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

export default StudentDashboard;
