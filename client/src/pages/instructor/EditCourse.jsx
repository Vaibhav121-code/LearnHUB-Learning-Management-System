import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import DashboardLayout from "../../layouts/DashboardLayout";
import { deleteCourse, getCourseById, updateCourse } from "../../services/courseService";
import { COURSE_CATEGORIES } from "../../utils/constants";
import { extractErrorMessage } from "../../utils/helpers";

function EditCourse() {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [removing, setRemoving] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    useEffect(() => {
        const loadCourse = async () => {
            try {
                const response = await getCourseById(courseId);
                const course = response.data.course;

                reset({
                    title: course.title || "",
                    description: course.description || "",
                    category: course.category || COURSE_CATEGORIES[0],
                    thumbnail: course.thumbnail || "",
                    isPublished: Boolean(course.isPublished)
                });
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load course"));
            } finally {
                setLoading(false);
            }
        };

        loadCourse();
    }, [courseId, reset]);

    const onSubmit = async (data) => {
        try {
            setSaving(true);
            await updateCourse(courseId, data);
            toast.success("Course updated");
            navigate("/instructor/dashboard");
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to update course"));
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Delete this course? This action cannot be undone.")) {
            return;
        }

        try {
            setRemoving(true);
            await deleteCourse(courseId);
            toast.success("Course deleted");
            navigate("/instructor/dashboard");
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to delete course"));
        } finally {
            setRemoving(false);
        }
    };

    return (
        <DashboardLayout
            title="Edit course"
            subtitle="Update course details and publishing status."
        >
            {loading ? (
                <Loader label="Loading course" />
            ) : (
                <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                    >
                        <div className="grid gap-5">
                            <div>
                                <label htmlFor="title" className="text-sm font-bold text-slate-700">
                                    Course title
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                    {...register("title", { required: "Title is required" })}
                                />
                                {errors.title && (
                                    <p className="mt-2 text-sm font-medium text-rose-600">
                                        {errors.title.message}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="description" className="text-sm font-bold text-slate-700">
                                    Description
                                </label>
                                <textarea
                                    id="description"
                                    rows="5"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                    {...register("description", { required: "Description is required" })}
                                />
                                {errors.description && (
                                    <p className="mt-2 text-sm font-medium text-rose-600">
                                        {errors.description.message}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <label htmlFor="category" className="text-sm font-bold text-slate-700">
                                        Category
                                    </label>
                                    <select
                                        id="category"
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                        {...register("category", { required: "Category is required" })}
                                    >
                                        {COURSE_CATEGORIES.map((category) => (
                                            <option key={category} value={category}>
                                                {category}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="thumbnail" className="text-sm font-bold text-slate-700">
                                        Thumbnail URL
                                    </label>
                                    <input
                                        id="thumbnail"
                                        type="url"
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                        {...register("thumbnail")}
                                    />
                                </div>
                            </div>

                            <label className="flex items-center gap-3 rounded-lg border border-slate-200 p-4">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 accent-blue-600"
                                    {...register("isPublished")}
                                />
                                <span className="text-sm font-bold text-slate-700">
                                    Publish this course
                                </span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                        >
                            {saving ? "Saving..." : "Save changes"}
                        </button>
                    </form>

                    <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                        <h2 className="text-lg font-black text-slate-950">Course actions</h2>
                        <div className="mt-4 grid gap-3">
                            <Link
                                to={`/instructor/courses/${courseId}/lessons`}
                                className="rounded-lg bg-slate-900 px-4 py-2 text-center text-sm font-black text-white transition hover:bg-slate-700"
                            >
                                Manage lessons
                            </Link>
                            <Link
                                to={`/courses/${courseId}`}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-black text-slate-700 transition hover:bg-slate-100"
                            >
                                Preview course
                            </Link>
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={removing}
                                className="rounded-lg border border-rose-200 px-4 py-2 text-sm font-black text-rose-700 transition hover:bg-rose-50"
                            >
                                {removing ? "Deleting..." : "Delete course"}
                            </button>
                        </div>
                    </aside>
                </div>
            )}
        </DashboardLayout>
    );
}

export default EditCourse;
