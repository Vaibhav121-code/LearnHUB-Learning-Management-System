import { Link } from "react-router-dom";

function QuizCard({ quiz }) {
    return (
        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                        Quiz
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-950">{quiz?.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">
                        {(quiz?.questions || []).length} questions - Passing score {quiz?.passingMarks || 50}%
                    </p>
                </div>
                <Link
                    to={`/student/quizzes/${quiz?._id}`}
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                    Start quiz
                </Link>
            </div>
        </article>
    );
}

export default QuizCard;
