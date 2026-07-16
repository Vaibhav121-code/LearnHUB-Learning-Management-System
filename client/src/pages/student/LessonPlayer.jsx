import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import CourseSidebar from "../../components/course/CourseSidebar";
import Loader from "../../components/common/Loader";
import QuizCard from "../../components/quiz/QuizCard";
import VideoPlayer from "../../components/lesson/VideoPlayer";
import DashboardLayout from "../../layouts/DashboardLayout";
import { completeLesson, getProgress } from "../../services/enrollmentService";
import { getLessonById, getLessonsByCourse } from "../../services/lessonService";
import { getLessonQuiz } from "../../services/quizService";
import { extractErrorMessage, formatDuration, getId } from "../../utils/helpers";

function LessonPlayer() {
    const { lessonId } = useParams();
    const [lesson, setLesson] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [quizzes, setQuizzes] = useState([]);
    const [progress, setProgress] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const courseId = getId(lesson?.course);

    useEffect(() => {
        const loadLesson = async () => {
            try {
                setLoading(true);
                const lessonResponse = await getLessonById(lessonId);
                const currentLesson = lessonResponse.data.lesson;
                const nextCourseId = getId(currentLesson.course);

                setLesson(currentLesson);

                const [lessonsResponse, quizzesResponse, progressResponse] = await Promise.all([
                    getLessonsByCourse(nextCourseId),
                    getLessonQuiz(lessonId),
                    getProgress(nextCourseId)
                ]);

                setLessons(lessonsResponse.data.lessons || []);
                setQuizzes(quizzesResponse.data.quizzes || []);
                setProgress(progressResponse.data);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load lesson"));
            } finally {
                setLoading(false);
            }
        };

        loadLesson();
    }, [lessonId]);

    const activeIndex = useMemo(
        () => lessons.findIndex((item) => item._id === lessonId),
        [lessonId, lessons]
    );
    const nextLesson = activeIndex >= 0 ? lessons[activeIndex + 1] : null;

    const completed = useMemo(() => {
        const completedIds = new Set(
            (progress?.completedLessons || []).map((item) => getId(item))
        );

        return completedIds.has(lessonId);
    }, [lessonId, progress]);

    const handleComplete = async () => {
        try {
            setSaving(true);
            const response = await completeLesson(lessonId);
            const progressResponse = await getProgress(courseId);

            setProgress(progressResponse.data);
            toast.success(response.data.message || "Lesson completed");
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to complete lesson"));
        } finally {
            setSaving(false);
        }
    };

    return (
        <DashboardLayout
            title={lesson?.title || "Lesson player"}
            subtitle={lesson?.course?.title || "Watch the lesson, mark it complete, and take quizzes."}
        >
            {loading ? (
                <Loader label="Loading lesson" />
            ) : lesson ? (
                <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
                    <div className="space-y-6">
                        <VideoPlayer url={lesson.videoUrl} title={lesson.title} />

                        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div>
                                    <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                                        Lesson {lesson.order} - {formatDuration(lesson.duration)}
                                    </p>
                                    <h2 className="mt-2 text-2xl font-black text-slate-950">
                                        {lesson.title}
                                    </h2>
                                    <p className="mt-3 leading-7 text-slate-600">
                                        {lesson.description}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleComplete}
                                    disabled={saving || completed}
                                    className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700 disabled:bg-emerald-600"
                                >
                                    {completed ? "Completed" : saving ? "Saving..." : "Mark complete"}
                                </button>
                            </div>
                        </section>

                        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h2 className="text-2xl font-black text-slate-950">Lesson quizzes</h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Test your understanding before moving on.
                                    </p>
                                </div>
                                {nextLesson && (
                                    <Link
                                        to={`/student/lessons/${nextLesson._id}`}
                                        className="rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-black text-slate-700 transition hover:bg-slate-100"
                                    >
                                        Next lesson
                                    </Link>
                                )}
                            </div>

                            <div className="mt-5 space-y-3">
                                {quizzes.length > 0 ? (
                                    quizzes.map((quiz) => (
                                        <QuizCard key={quiz._id} quiz={quiz} />
                                    ))
                                ) : (
                                    <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                                        No quiz has been added to this lesson yet.
                                    </p>
                                )}
                            </div>
                        </section>
                    </div>

                    <CourseSidebar
                        lessons={lessons}
                        activeLessonId={lessonId}
                        courseId={courseId}
                        progress={progress}
                    />
                </div>
            ) : (
                <div className="rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
                    <h2 className="text-2xl font-black text-slate-950">Lesson not found</h2>
                    <Link className="mt-5 inline-block font-bold text-blue-700" to="/student/courses">
                        Back to my courses
                    </Link>
                </div>
            )}
        </DashboardLayout>
    );
}

export default LessonPlayer;
