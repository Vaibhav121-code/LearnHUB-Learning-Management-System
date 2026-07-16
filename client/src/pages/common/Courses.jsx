import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import CourseCard from "../../components/course/CourseCard";
import Loader from "../../components/common/Loader";
import MainLayout from "../../layouts/MainLayout";
import { getAllCourses } from "../../services/courseService";
import { COURSE_CATEGORIES } from "../../utils/constants";
import { extractErrorMessage } from "../../utils/helpers";

function Courses() {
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
            const matchesSearch = `${course.title} ${course.description} ${course.category}`
                .toLowerCase()
                .includes(search.toLowerCase());
            const matchesCategory = category === "All" || course.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [category, courses, search]);

    return (
        <MainLayout>
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                        Course catalog
                    </p>
                    <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                Explore courses
                            </h1>
                            <p className="mt-4 max-w-2xl text-lg text-slate-600">
                                Find practical courses created by LearnHub instructors.
                            </p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_220px] lg:min-w-[520px]">
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search courses"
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
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {loading ? (
                    <Loader label="Loading courses" />
                ) : filteredCourses.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredCourses.map((course) => (
                            <CourseCard key={course._id} course={course} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
                        <h2 className="text-2xl font-black text-slate-950">No courses found</h2>
                        <p className="mt-2 text-slate-600">
                            Try a different search term or category.
                        </p>
                    </div>
                )}
            </section>
        </MainLayout>
    );
}

export default Courses;
