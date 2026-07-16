import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getMyCourses, unenrollCourse } from "../../services/enrollmentService";
import { extractErrorMessage, getCourseImage } from "../../utils/helpers";

function MyCourses() {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [removingId, setRemovingId] = useState("");

    useEffect(() => {
        const loadCourses = async () => {
            try {
                const response = await getMyCourses();
                setEnrollments(response.data.enrollments || []);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load your courses"));
            } finally {
                setLoading(false);
            }
        };

        loadCourses();
    }, []);

    const handleUnenroll = async (courseId) => {
        try {
            setRemovingId(courseId);
            await unenrollCourse(courseId);
            setEnrollments((current) =>
                current.filter((enrollment) => enrollment.course?._id !== courseId)
            );
            toast.success("Course removed");
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to remove course"));
        } finally {
            setRemovingId("");
        }
    };

    return (
        <DashboardLayout
            title="My courses"
            subtitle="Manage your enrollments and return to active course work."
        >
            {loading ? (
                <Loader label="Loading your courses" />
            ) : enrollments.length > 0 ? (
                <div className="grid gap-6 lg:grid-cols-2">
                    {enrollments.map((enrollment) => {
                        const course = enrollment.course;

                        if (!course) {
                            return null;
                        }

                        return (
                            <article
                                key={enrollment._id}
                                className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                            >
                                <img
                                    src={getCourseImage(course)}
                                    alt={course.title}
                                    className="h-52 w-full object-cover"
                                />
                                <div className="space-y-5 p-5">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                                            {course.category}
                                        </p>
                                        <h2 className="mt-2 text-2xl font-black text-slate-950">
                                            {course.title}
                                        </h2>
                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                                            {course.description}
                                        </p>
                                    </div>

                                    <div>
                                        <div className="flex justify-between text-sm font-bold text-slate-700">
                                            <span>Progress</span>
                                            <span>{enrollment.progress || 0}%</span>
                                        </div>
                                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className="h-full bg-blue-600"
                                                style={{ width: `${enrollment.progress || 0}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-3 sm:flex-row">
                                        <Link
                                            to={`/courses/${course._id}`}
                                            className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-black text-white transition hover:bg-blue-700"
                                        >
                                            Continue
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleUnenroll(course._id)}
                                            disabled={removingId === course._id}
                                            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-black text-slate-700 transition hover:bg-slate-100"
                                        >
                                            {removingId === course._id ? "Removing..." : "Unenroll"}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
                    <h2 className="text-2xl font-black text-slate-950">No courses yet</h2>
                    <p className="mt-2 text-slate-600">
                        Enroll in a course to start building your dashboard.
                    </p>
                    <Link
                        to="/courses"
                        className="mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                    >
                        Browse courses
                    </Link>
                </div>
            )}
        </DashboardLayout>
    );
}

export default MyCourses;
