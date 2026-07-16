import StatsCard from "./StatsCard";

function AdminStats({ dashboard }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard label="Users" value={dashboard?.users} tone="blue" />
            <StatsCard label="Students" value={dashboard?.students} tone="green" />
            <StatsCard label="Instructors" value={dashboard?.instructors} tone="amber" />
            <StatsCard label="Courses" value={dashboard?.courses} tone="rose" />
            <StatsCard label="Lessons" value={dashboard?.lessons} tone="slate" />
            <StatsCard label="Quizzes" value={dashboard?.quizzes} tone="blue" />
            <StatsCard label="Enrollments" value={dashboard?.enrollments} tone="green" />
        </div>
    );
}

export default AdminStats;
