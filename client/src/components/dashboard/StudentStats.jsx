import StatsCard from "./StatsCard";

function StudentStats({ dashboard }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard
                label="Enrolled courses"
                value={dashboard?.enrolledCourses}
                helper="Active learning paths"
                tone="blue"
            />
            <StatsCard
                label="Lessons complete"
                value={dashboard?.completedLessons}
                helper="Marked as finished"
                tone="green"
            />
            <StatsCard
                label="Quiz attempts"
                value={dashboard?.quizzesAttempted}
                helper="Submitted assessments"
                tone="amber"
            />
            <StatsCard
                label="Average score"
                value={`${dashboard?.averageScore || 0}%`}
                helper="Across all attempts"
                tone="rose"
            />
        </div>
    );
}

export default StudentStats;
