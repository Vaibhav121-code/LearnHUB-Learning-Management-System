import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getAllCourses } from "../../services/courseService";
import { COURSE_CATEGORIES } from "../../utils/constants";
import { extractErrorMessage, formatDate } from "../../utils/helpers";

function ManageCourses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    useEffect(() => {
        const loadCourses = async () => {
            try {
                const response = await getAllCourses();
                setCourses(response.data.courses || []);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load courses"));
            } finally {
                setLoading(false);
            }
        };

        loadCourses();
    }, []);

    const categories = useMemo(() => {
        const found = courses.map((course) => course.category).filter(Boolean);
        return ["All", ...new Set([...COURSE_CATEGORIES, ...found])];
    }, [courses]);

    const filteredCourses = useMemo(() => {
        return courses.filter((course) => {
            const text = `${course.title} ${course.category} ${course.instructor?.name || ""}`.toLowerCase();
            const matchesSearch = text.includes(search.toLowerCase());
            const matchesCategory = category === "All" || course.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [category, courses, search]);

    return (
        <DashboardLayout
            title="Manage courses"
            subtitle="Review course records, instructors, categories, and publication status."
        >
            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="grid gap-3 md:grid-cols-[1fr_240px]">
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search title, category, or instructor"
                        className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                    <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <Loader label="Loading courses" />
                ) : (
                    <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
                        <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 bg-slate-50 px-4 py-3 text-sm font-black text-slate-600 md:grid">
                            <span>Course</span>
                            <span>Instructor</span>
                            <span>Category</span>
                            <span>Status</span>
                            <span>Created</span>
                        </div>
                        <div className="divide-y divide-slate-200">
                            {filteredCourses.length > 0 ? (
                                filteredCourses.map((course) => (
                                    <article
                                        key={course._id}
                                        className="grid gap-3 px-4 py-4 text-sm md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:items-center md:gap-4"
                                    >
                                        <div>
                                            <Link
                                                to={`/courses/${course._id}`}
                                                className="font-black text-slate-950 hover:text-blue-700"
                                            >
                                                {course.title}
                                            </Link>
                                            <p className="mt-1 line-clamp-2 text-slate-500">
                                                {course.description}
                                            </p>
                                        </div>
                                        <span className="font-medium text-slate-700">
                                            {course.instructor?.name || "Unknown"}
                                        </span>
                                        <span className="text-slate-600">{course.category}</span>
                                        <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
                                            course.isPublished
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "bg-amber-50 text-amber-700"
                                        }`}
                                        >
                                            {course.isPublished ? "Published" : "Draft"}
                                        </span>
                                        <span className="text-slate-500">{formatDate(course.createdAt)}</span>
                                    </article>
                                ))
                            ) : (
                                <div className="p-10 text-center text-slate-600">
                                    No courses match your filters.
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </section>
        </DashboardLayout>
    );
}

export default ManageCourses;
