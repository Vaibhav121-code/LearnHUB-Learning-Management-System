function ResultCard({ attempt }) {
    if (!attempt) {
        return null;
    }

    return (
        <div className={`rounded-lg border p-6 shadow-sm ${
            attempt.passed
                ? "border-emerald-200 bg-emerald-50"
                : "border-rose-200 bg-rose-50"
        }`}
        >
            <p className="text-sm font-bold uppercase tracking-wide text-slate-600">
                Quiz result
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-950">
                {attempt.percentage}%
            </h2>
            <p className="mt-2 text-slate-700">
                Score: {attempt.score} point{attempt.score === 1 ? "" : "s"}
            </p>
            <p className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-bold ${
                attempt.passed
                    ? "bg-emerald-600 text-white"
                    : "bg-rose-600 text-white"
            }`}
            >
                {attempt.passed ? "Passed" : "Needs review"}
            </p>
        </div>
    );
}

export default ResultCard;
