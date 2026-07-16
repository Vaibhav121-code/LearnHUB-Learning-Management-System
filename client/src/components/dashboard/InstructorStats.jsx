import StatsCard from "./StatsCard";

function InstructorStats({ dashboard }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard
                label="Courses"
                value={dashboard?.totalCourses}
                helper="Created by you"
                tone="blue"
            />
            <StatsCard
                label="Lessons"
                value={dashboard?.totalLessons}
                helper="Published curriculum"
                tone="green"
            />
            <StatsCard
                label="Quizzes"
                value={dashboard?.totalQuizzes}
                helper="Assessments ready"
                tone="amber"
            />
            <StatsCard
                label="Students"
                value={dashboard?.totalStudents}
                helper="Course enrollments"
                tone="rose"
            />
        </div>
    );
}

export default InstructorStats;
