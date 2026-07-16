import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getCourseById } from "../../services/courseService";
import {
    createLesson,
    deleteLesson,
    getLessonsByCourse,
    updateLesson
} from "../../services/lessonService";
import { extractErrorMessage, formatDuration } from "../../utils/helpers";

const emptyForm = {
    title: "",
    description: "",
    videoUrl: "",
    duration: 0,
    order: 1,
    isPreview: false
};

function ManageLessons() {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState("");

    const fetchData = useCallback(async () => {
        const [courseResponse, lessonsResponse] = await Promise.all([
            getCourseById(courseId),
            getLessonsByCourse(courseId)
        ]);

        return {
            course: courseResponse.data.course,
            lessons: lessonsResponse.data.lessons || []
        };
    }, [courseId]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchData();

                setCourse(data.course);
                setLessons(data.lessons);
                setForm((current) => ({
                    ...current,
                    order: data.lessons.length + 1
                }));
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load lessons"));
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [fetchData]);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const resetForm = (nextOrder = lessons.length + 1) => {
        setForm({
            ...emptyForm,
            order: nextOrder
        });
        setEditingId("");
    };

    const handleEdit = (lesson) => {
        setEditingId(lesson._id);
        setForm({
            title: lesson.title || "",
            description: lesson.description || "",
            videoUrl: lesson.videoUrl || "",
            duration: lesson.duration || 0,
            order: lesson.order || 1,
            isPreview: Boolean(lesson.isPreview)
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const payload = {
            ...form,
            duration: Number(form.duration) || 0,
            order: Number(form.order) || 1,
            course: courseId
        };

        try {
            setSaving(true);

            if (editingId) {
                await updateLesson(editingId, payload);
                toast.success("Lesson updated");
            } else {
                await createLesson(payload);
                toast.success("Lesson created");
            }

            resetForm();
            const data = await fetchData();
            setCourse(data.course);
            setLessons(data.lessons);
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to save lesson"));
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (lessonId) => {
        if (!window.confirm("Delete this lesson?")) {
            return;
        }

        try {
            setDeletingId(lessonId);
            await deleteLesson(lessonId);
            toast.success("Lesson deleted");
            const data = await fetchData();
            setCourse(data.course);
            setLessons(data.lessons);
            resetForm(data.lessons.length + 1);
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to delete lesson"));
        } finally {
            setDeletingId("");
        }
    };

    return (
        <DashboardLayout
            title="Manage lessons"
            subtitle={course ? `Build the curriculum for ${course.title}.` : "Build course curriculum."}
        >
            {loading ? (
                <Loader label="Loading lessons" />
            ) : (
                <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
                    <section className="space-y-4">
                        {lessons.length > 0 ? (
                            lessons.map((lesson) => (
                                <article
                                    key={lesson._id}
                                    className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
                                >
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                                                Lesson {lesson.order} - {formatDuration(lesson.duration)}
                                            </p>
                                            <h2 className="mt-1 text-xl font-black text-slate-950">
                                                {lesson.title}
                                            </h2>
                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                                                {lesson.description}
                                            </p>
                                            {lesson.isPreview && (
                                                <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                                    Preview lesson
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(lesson)}
                                                className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-bold text-white transition hover:bg-slate-700"
                                            >
                                                Edit
                                            </button>
                                            <Link
                                                to={`/instructor/lessons/${lesson._id}/quiz`}
                                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                                            >
                                                Quiz
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(lesson._id)}
                                                disabled={deletingId === lesson._id}
                                                className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-bold text-rose-700 transition hover:bg-rose-50"
                                            >
                                                {deletingId === lesson._id ? "Deleting..." : "Delete"}
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
                                <h2 className="text-2xl font-black text-slate-950">No lessons yet</h2>
                                <p className="mt-2 text-slate-600">
                                    Add the first lesson using the form.
                                </p>
                            </div>
                        )}
                    </section>

                    <form
                        onSubmit={handleSubmit}
                        className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                    >
                        <h2 className="text-xl font-black text-slate-950">
                            {editingId ? "Edit lesson" : "Add lesson"}
                        </h2>

                        <div className="mt-5 grid gap-4">
                            <input
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                required
                                placeholder="Lesson title"
                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                required
                                rows="4"
                                placeholder="Lesson description"
                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />
                            <input
                                name="videoUrl"
                                value={form.videoUrl}
                                onChange={handleChange}
                                required
                                type="url"
                                placeholder="Video URL"
                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />
                            <div className="grid gap-4 sm:grid-cols-2">
                                <input
                                    name="duration"
                                    value={form.duration}
                                    onChange={handleChange}
                                    type="number"
                                    min="0"
                                    placeholder="Duration minutes"
                                    className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />
                                <input
                                    name="order"
                                    value={form.order}
                                    onChange={handleChange}
                                    required
                                    type="number"
                                    min="1"
                                    placeholder="Order"
                                    className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />
                            </div>
                            <label className="flex items-center gap-3 rounded-lg border border-slate-200 p-4">
                                <input
                                    name="isPreview"
                                    checked={form.isPreview}
                                    onChange={handleChange}
                                    type="checkbox"
                                    className="h-4 w-4 accent-blue-600"
                                />
                                <span className="text-sm font-bold text-slate-700">
                                    Allow preview before enrollment
                                </span>
                            </label>
                        </div>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                            >
                                {saving ? "Saving..." : editingId ? "Save lesson" : "Create lesson"}
                            </button>
                            {editingId && (
                                <button
                                    type="button"
                                    onClick={() => resetForm()}
                                    className="flex-1 rounded-lg border border-slate-300 px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-100"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            )}
        </DashboardLayout>
    );
}

export default ManageLessons;
