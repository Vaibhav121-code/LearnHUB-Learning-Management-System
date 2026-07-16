import { Link } from "react-router-dom";
import { getCourseImage } from "../../utils/helpers";

function CourseCard({ course, actionLabel = "View course", to }) {
    const instructorName = course?.instructor?.name || "LearnHub Instructor";

    return (
        <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <Link to={to || `/courses/${course?._id}`} className="block">
                <img
                    src={getCourseImage(course)}
                    alt={course?.title}
                    className="h-44 w-full object-cover"
                />
                <div className="space-y-4 p-5">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                            {course?.category || "Course"}
                        </p>
                        <h3 className="mt-2 line-clamp-2 text-xl font-bold text-slate-950">
                            {course?.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                            {course?.description}
                        </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm">
                        <span className="font-medium text-slate-600">{instructorName}</span>
                        <span className="font-semibold text-blue-700">{actionLabel}</span>
                    </div>
                </div>
            </Link>
        </article>
    );
}

export default CourseCard;
