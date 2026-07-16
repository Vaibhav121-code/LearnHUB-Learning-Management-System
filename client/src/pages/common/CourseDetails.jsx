import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import LessonCard from "../../components/lesson/LessonCard";
import MainLayout from "../../layouts/MainLayout";
import useAuth from "../../hooks/useAuth";
import { getCourseById } from "../../services/courseService";
import { enrollCourse, getMyCourses, getProgress } from "../../services/enrollmentService";
import { getLessonsByCourse } from "../../services/lessonService";
import {
    extractErrorMessage,
    formatDate,
    getCourseImage,
    getId
} from "../../utils/helpers";

function CourseDetails() {
    const { courseId } = useParams();
    const { user } = useAuth();
    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [progress, setProgress] = useState(null);
    const [enrolled, setEnrolled] = useState(false);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);

    const isStudent = user?.role === "student";

    useEffect(() => {
        const loadCourse = async () => {
            try {
                setLoading(true);
                const [courseResponse, lessonResponse] = await Promise.all([
                    getCourseById(courseId),
                    getLessonsByCourse(courseId)
                ]);

                setCourse(courseResponse.data.course);
                setLessons(lessonResponse.data.lessons || []);

                if (isStudent) {
                    const myCoursesResponse = await getMyCourses();
                    const hasEnrollment = (myCoursesResponse.data.enrollments || []).some(
                        (enrollment) => getId(enrollment.course) === courseId
                    );

                    setEnrolled(hasEnrollment);

                    if (hasEnrollment) {
                        const progressResponse = await getProgress(courseId);
                        setProgress(progressResponse.data);
                    }
                }
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load course"));
            } finally {
                setLoading(false);
            }
        };

        loadCourse();
    }, [courseId, isStudent]);

    const firstLesson = useMemo(() => lessons[0], [lessons]);

    const handleEnroll = async () => {
        try {
            setEnrolling(true);
            await enrollCourse(courseId);
            setEnrolled(true);

            const progressResponse = await getProgress(courseId);
            setProgress(progressResponse.data);

            toast.success("Enrollment successful");
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to enroll"));
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) {
        return (
            <MainLayout>
                <Loader label="Loading course" />
            </MainLayout>
        );
    }

    if (!course) {
        return (
            <MainLayout>
                <div className="mx-auto max-w-3xl px-4 py-20 text-center">
                    <h1 className="text-3xl font-black text-slate-950">Course not found</h1>
                    <Link className="mt-5 inline-block font-bold text-blue-700" to="/courses">
                        Back to courses
                    </Link>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <section className="bg-white">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                            {course.category}
                        </p>
                        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                            {course.title}
                        </h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                            {course.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
                            <span className="rounded-full bg-slate-100 px-4 py-2 font-semibold">
                                Instructor: {course.instructor?.name || "LearnHub"}
                            </span>
                            <span className="rounded-full bg-slate-100 px-4 py-2 font-semibold">
                                Created {formatDate(course.createdAt)}
                            </span>
                            <span className="rounded-full bg-slate-100 px-4 py-2 font-semibold">
                                {lessons.length} lesson{lessons.length === 1 ? "" : "s"}
                            </span>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                        <img
                            src={getCourseImage(course)}
                            alt={course.title}
                            className="h-64 w-full object-cover"
                        />
                        <div className="space-y-4 p-5">
                            {isStudent ? (
                                enrolled ? (
                                    <Link
                                        to={firstLesson ? `/student/lessons/${firstLesson._id}` : "/student/courses"}
                                        className="block rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-black text-white transition hover:bg-blue-700"
                                    >
                                        Continue learning
                                    </Link>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleEnroll}
                                        disabled={enrolling}
                                        className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                                    >
                                        {enrolling ? "Enrolling..." : "Enroll now"}
                                    </button>
                                )
                            ) : user ? (
                                <Link
                                    to="/courses"
                                    className="block rounded-lg bg-slate-900 px-5 py-3 text-center text-sm font-black text-white transition hover:bg-slate-700"
                                >
                                    Browse catalog
                                </Link>
                            ) : (
                                <Link
                                    to="/login"
                                    state={{ from: `/courses/${courseId}` }}
                                    className="block rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-black text-white transition hover:bg-blue-700"
                                >
                                    Login to enroll
                                </Link>
                            )}

                            {progress && (
                                <div>
                                    <div className="flex justify-between text-sm font-bold text-slate-700">
                                        <span>Progress</span>
                                        <span>{progress.progress}%</span>
                                    </div>
                                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className="h-full bg-blue-600"
                                            style={{ width: `${progress.progress}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                            Curriculum
                        </p>
                        <h2 className="mt-1 text-3xl font-black text-slate-950">
                            Course lessons
                        </h2>
                    </div>
                </div>

                <div className="space-y-4">
                    {lessons.length > 0 ? (
                        lessons.map((lesson) => (
                            <LessonCard
                                key={lesson._id}
                                lesson={lesson}
                                locked={!isStudent || (!enrolled && !lesson.isPreview)}
                            />
                        ))
                    ) : (
                        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
                            <h3 className="text-xl font-black text-slate-950">
                                No lessons yet
                            </h3>
                            <p className="mt-2 text-slate-600">
                                This course curriculum is being prepared.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}

export default CourseDetails;
