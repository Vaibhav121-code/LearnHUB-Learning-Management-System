import { Link } from "react-router-dom";
import { formatDuration, getId } from "../../utils/helpers";

function CourseSidebar({ lessons = [], activeLessonId, courseId, progress }) {
    const completedIds = new Set(
        (progress?.completedLessons || []).map((lesson) => getId(lesson))
    );

    return (
        <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-950">Course lessons</h2>
                {typeof progress?.progress === "number" && (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                        {progress.progress}%
                    </span>
                )}
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                    className="h-full bg-blue-600"
                    style={{ width: `${progress?.progress || 0}%` }}
                />
            </div>

            <div className="mt-5 space-y-2">
                {lessons.length === 0 ? (
                    <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                        Lessons will appear here once the instructor adds them.
                    </p>
                ) : (
                    lessons.map((lesson) => {
                        const lessonId = getId(lesson);
                        const isActive = activeLessonId === lessonId;
                        const isComplete = completedIds.has(lessonId);

                        return (
                            <Link
                                key={lessonId}
                                to={`/student/lessons/${lessonId}`}
                                className={`block rounded-lg border p-4 transition ${
                                    isActive
                                        ? "border-blue-300 bg-blue-50"
                                        : "border-slate-200 hover:border-blue-200 hover:bg-slate-50"
                                }`}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-950">
                                            {lesson.order}. {lesson.title}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {formatDuration(lesson.duration)}
                                        </p>
                                    </div>
                                    {isComplete && (
                                        <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
                                            Done
                                        </span>
                                    )}
                                </div>
                            </Link>
                        );
                    })
                )}
            </div>

            {courseId && (
                <Link
                    to={`/courses/${courseId}`}
                    className="mt-5 block text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                    Back to course details
                </Link>
            )}
        </aside>
    );
}

export default CourseSidebar;
