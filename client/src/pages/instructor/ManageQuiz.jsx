import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";

import Loader from "../../components/common/Loader";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getLessonById } from "../../services/lessonService";
import {
    createQuiz,
    deleteQuiz,
    getLessonQuiz,
    updateQuiz
} from "../../services/quizService";
import { extractErrorMessage, getId } from "../../utils/helpers";

const createEmptyQuestion = () => ({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    marks: 1
});

const createEmptyForm = () => ({
    title: "",
    passingMarks: 50,
    timeLimit: 30,
    questions: [createEmptyQuestion()]
});

function ManageQuiz() {
    const { lessonId } = useParams();
    const [lesson, setLesson] = useState(null);
    const [quizzes, setQuizzes] = useState([]);
    const [form, setForm] = useState(createEmptyForm());
    const [editingId, setEditingId] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState("");

    const courseId = getId(lesson?.course);

    const fetchData = useCallback(async () => {
        const [lessonResponse, quizResponse] = await Promise.all([
            getLessonById(lessonId),
            getLessonQuiz(lessonId)
        ]);

        return {
            lesson: lessonResponse.data.lesson,
            quizzes: quizResponse.data.quizzes || []
        };
    }, [lessonId]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchData();

                setLesson(data.lesson);
                setQuizzes(data.quizzes);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load quiz data"));
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [fetchData]);

    const updateQuestion = (questionIndex, field, value) => {
        setForm((current) => ({
            ...current,
            questions: current.questions.map((question, index) =>
                index === questionIndex
                    ? { ...question, [field]: value }
                    : question
            )
        }));
    };

    const updateOption = (questionIndex, optionIndex, value) => {
        setForm((current) => ({
            ...current,
            questions: current.questions.map((question, index) => {
                if (index !== questionIndex) {
                    return question;
                }

                return {
                    ...question,
                    options: question.options.map((option, currentOptionIndex) =>
                        currentOptionIndex === optionIndex ? value : option
                    )
                };
            })
        }));
    };

    const addQuestion = () => {
        setForm((current) => ({
            ...current,
            questions: [...current.questions, createEmptyQuestion()]
        }));
    };

    const removeQuestion = (questionIndex) => {
        setForm((current) => ({
            ...current,
            questions: current.questions.filter((_, index) => index !== questionIndex)
        }));
    };

    const addOption = (questionIndex) => {
        setForm((current) => ({
            ...current,
            questions: current.questions.map((question, index) =>
                index === questionIndex
                    ? { ...question, options: [...question.options, ""] }
                    : question
            )
        }));
    };

    const removeOption = (questionIndex, optionIndex) => {
        setForm((current) => ({
            ...current,
            questions: current.questions.map((question, index) => {
                if (index !== questionIndex || question.options.length <= 2) {
                    return question;
                }

                const options = question.options.filter((_, currentOptionIndex) =>
                    currentOptionIndex !== optionIndex
                );
                const correctAnswer = Math.min(question.correctAnswer, options.length - 1);

                return {
                    ...question,
                    options,
                    correctAnswer
                };
            })
        }));
    };

    const validateForm = () => {
        if (!form.title.trim()) {
            toast.error("Quiz title is required");
            return false;
        }

        if (form.questions.length === 0) {
            toast.error("Add at least one question");
            return false;
        }

        const invalidQuestion = form.questions.some((question) => {
            const validOptions = question.options.filter((option) => option.trim());

            return !question.question.trim() || validOptions.length < 2;
        });

        if (invalidQuestion) {
            toast.error("Each question needs text and at least two options");
            return false;
        }

        return true;
    };

    const resetForm = () => {
        setForm(createEmptyForm());
        setEditingId("");
    };

    const handleEdit = (quiz) => {
        setEditingId(quiz._id);
        setForm({
            title: quiz.title || "",
            passingMarks: quiz.passingMarks || 50,
            timeLimit: quiz.timeLimit || 30,
            questions: (quiz.questions || []).map((question) => ({
                question: question.question || "",
                options: question.options?.length ? question.options : ["", ""],
                correctAnswer: Number(question.correctAnswer) || 0,
                marks: Number(question.marks) || 1
            }))
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        const payload = {
            title: form.title.trim(),
            lesson: lessonId,
            passingMarks: Number(form.passingMarks) || 50,
            timeLimit: Number(form.timeLimit) || 30,
            questions: form.questions.map((question) => ({
                question: question.question.trim(),
                options: question.options.map((option) => option.trim()).filter(Boolean),
                correctAnswer: Number(question.correctAnswer) || 0,
                marks: Number(question.marks) || 1
            }))
        };

        try {
            setSaving(true);

            if (editingId) {
                await updateQuiz(editingId, payload);
                toast.success("Quiz updated");
            } else {
                await createQuiz(payload);
                toast.success("Quiz created");
            }

            resetForm();
            const data = await fetchData();
            setLesson(data.lesson);
            setQuizzes(data.quizzes);
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to save quiz"));
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (quizId) => {
        if (!window.confirm("Delete this quiz?")) {
            return;
        }

        try {
            setDeletingId(quizId);
            await deleteQuiz(quizId);
            toast.success("Quiz deleted");
            const data = await fetchData();
            setLesson(data.lesson);
            setQuizzes(data.quizzes);
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to delete quiz"));
        } finally {
            setDeletingId("");
        }
    };

    return (
        <DashboardLayout
            title="Manage quiz"
            subtitle={lesson ? `Create assessments for ${lesson.title}.` : "Create lesson assessments."}
        >
            {loading ? (
                <Loader label="Loading quiz editor" />
            ) : (
                <div className="grid gap-8 xl:grid-cols-[380px_1fr]">
                    <aside className="space-y-4">
                        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                            <h2 className="text-xl font-black text-slate-950">Existing quizzes</h2>
                            <div className="mt-4 space-y-3">
                                {quizzes.length > 0 ? (
                                    quizzes.map((quiz) => (
                                        <article
                                            key={quiz._id}
                                            className="rounded-lg border border-slate-200 p-4"
                                        >
                                            <h3 className="font-black text-slate-950">{quiz.title}</h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                {(quiz.questions || []).length} questions - Passing {quiz.passingMarks}%
                                            </p>
                                            <div className="mt-3 flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleEdit(quiz)}
                                                    className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-bold text-white transition hover:bg-slate-700"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(quiz._id)}
                                                    disabled={deletingId === quiz._id}
                                                    className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-bold text-rose-700 transition hover:bg-rose-50"
                                                >
                                                    {deletingId === quiz._id ? "Deleting..." : "Delete"}
                                                </button>
                                            </div>
                                        </article>
                                    ))
                                ) : (
                                    <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                                        No quizzes have been created for this lesson.
                                    </p>
                                )}
                            </div>
                        </div>

                        {courseId && (
                            <Link
                                to={`/instructor/courses/${courseId}/lessons`}
                                className="block rounded-lg border border-slate-300 bg-white px-4 py-3 text-center text-sm font-black text-slate-700 transition hover:bg-slate-100"
                            >
                                Back to lessons
                            </Link>
                        )}
                    </aside>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                    >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-xl font-black text-slate-950">
                                    {editingId ? "Edit quiz" : "Create quiz"}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Add questions, options, answers, marks, and timing.
                                </p>
                            </div>
                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-black text-slate-700 transition hover:bg-slate-100"
                                >
                                    New quiz
                                </button>
                            )}
                        </div>

                        <div className="mt-6 grid gap-4 md:grid-cols-3">
                            <input
                                value={form.title}
                                onChange={(event) =>
                                    setForm((current) => ({ ...current, title: event.target.value }))
                                }
                                placeholder="Quiz title"
                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 md:col-span-3"
                            />
                            <input
                                value={form.passingMarks}
                                onChange={(event) =>
                                    setForm((current) => ({ ...current, passingMarks: event.target.value }))
                                }
                                type="number"
                                min="0"
                                max="100"
                                placeholder="Passing score"
                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />
                            <input
                                value={form.timeLimit}
                                onChange={(event) =>
                                    setForm((current) => ({ ...current, timeLimit: event.target.value }))
                                }
                                type="number"
                                min="1"
                                placeholder="Time limit minutes"
                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />
                            <button
                                type="button"
                                onClick={addQuestion}
                                className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-100"
                            >
                                Add question
                            </button>
                        </div>

                        <div className="mt-6 space-y-5">
                            {form.questions.map((question, questionIndex) => (
                                <section
                                    key={`question-${questionIndex}`}
                                    className="rounded-lg border border-slate-200 p-4"
                                >
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <h3 className="font-black text-slate-950">
                                            Question {questionIndex + 1}
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={() => removeQuestion(questionIndex)}
                                            disabled={form.questions.length === 1}
                                            className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-bold text-rose-700 transition hover:bg-rose-50"
                                        >
                                            Remove
                                        </button>
                                    </div>

                                    <div className="mt-4 grid gap-4">
                                        <textarea
                                            value={question.question}
                                            onChange={(event) =>
                                                updateQuestion(questionIndex, "question", event.target.value)
                                            }
                                            rows="2"
                                            placeholder="Question text"
                                            className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                        />

                                        {question.options.map((option, optionIndex) => (
                                            <div
                                                key={`question-${questionIndex}-option-${optionIndex}`}
                                                className="grid gap-3 sm:grid-cols-[1fr_auto_auto]"
                                            >
                                                <input
                                                    value={option}
                                                    onChange={(event) =>
                                                        updateOption(questionIndex, optionIndex, event.target.value)
                                                    }
                                                    placeholder={`Option ${optionIndex + 1}`}
                                                    className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                                />
                                                <label className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700">
                                                    <input
                                                        type="radio"
                                                        name={`correct-${questionIndex}`}
                                                        checked={Number(question.correctAnswer) === optionIndex}
                                                        onChange={() =>
                                                            updateQuestion(questionIndex, "correctAnswer", optionIndex)
                                                        }
                                                        className="h-4 w-4 accent-blue-600"
                                                    />
                                                    Correct
                                                </label>
                                                <button
                                                    type="button"
                                                    onClick={() => removeOption(questionIndex, optionIndex)}
                                                    disabled={question.options.length <= 2}
                                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        ))}

                                        <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
                                            <button
                                                type="button"
                                                onClick={() => addOption(questionIndex)}
                                                className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-100"
                                            >
                                                Add option
                                            </button>
                                            <input
                                                value={question.marks}
                                                onChange={(event) =>
                                                    updateQuestion(questionIndex, "marks", event.target.value)
                                                }
                                                type="number"
                                                min="1"
                                                placeholder="Marks"
                                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                            />
                                        </div>
                                    </div>
                                </section>
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                        >
                            {saving ? "Saving..." : editingId ? "Save quiz" : "Create quiz"}
                        </button>
                    </form>
                </div>
            )}
        </DashboardLayout>
    );
}

export default ManageQuiz;
