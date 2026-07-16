import { Link } from "react-router-dom";
import { formatDuration } from "../../utils/helpers";

function LessonCard({ lesson, locked = false }) {
    const content = (
        <div className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div>
                <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                    Lesson {lesson?.order}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-950">{lesson?.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                    {lesson?.description}
                </p>
                <p className="mt-3 text-sm font-medium text-slate-500">
                    {formatDuration(lesson?.duration)}
                </p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                locked
                    ? "bg-slate-100 text-slate-500"
                    : "bg-emerald-50 text-emerald-700"
            }`}
            >
                {locked ? "Enroll" : "Open"}
            </span>
        </div>
    );

    if (locked) {
        return content;
    }

    return (
        <Link to={`/student/lessons/${lesson?._id}`} className="block">
            {content}
        </Link>
    );
}

export default LessonCard;
