import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";
import { createCourse } from "../../services/courseService";
import { COURSE_CATEGORIES } from "../../utils/constants";
import { extractErrorMessage } from "../../utils/helpers";

function CreateCourse() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            title: "",
            description: "",
            category: COURSE_CATEGORIES[0],
            thumbnail: ""
        }
    });

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            const response = await createCourse(data);
            toast.success("Course created");
            navigate(`/instructor/courses/${response.data.course._id}/lessons`);
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to create course"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout
            title="Create course"
            subtitle="Start with the course overview, then add lessons and quizzes."
        >
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="max-w-3xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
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
                                placeholder="https://..."
                                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                {...register("thumbnail")}
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                >
                    {loading ? "Creating..." : "Create course"}
                </button>
            </form>
        </DashboardLayout>
    );
}

export default CreateCourse;
