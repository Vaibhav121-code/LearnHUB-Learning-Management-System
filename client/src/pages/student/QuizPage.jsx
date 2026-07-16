import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import Question from "../../components/quiz/Question";
import ResultCard from "../../components/quiz/ResultCard";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getQuizById, submitQuiz } from "../../services/quizService";
import { extractErrorMessage, getId } from "../../utils/helpers";

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function QuizPage() {
    const { quizId } = useParams();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [attempt, setAttempt] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [timeLeft, setTimeLeft] = useState(null);

    useEffect(() => {
        const loadQuiz = async () => {
            try {
                const response = await getQuizById(quizId);
                const nextQuiz = response.data.quiz;

                setQuiz(nextQuiz);
                setTimeLeft((nextQuiz.timeLimit || 30) * 60);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load quiz"));
            } finally {
                setLoading(false);
            }
        };

        loadQuiz();
    }, [quizId]);

    useEffect(() => {
        if (timeLeft === null || attempt || timeLeft <= 0) {
            return undefined;
        }

        const intervalId = window.setInterval(() => {
            setTimeLeft((current) => Math.max((current || 0) - 1, 0));
        }, 1000);

        return () => window.clearInterval(intervalId);
    }, [attempt, timeLeft]);

    const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
    const totalQuestions = quiz?.questions?.length || 0;
    const lessonId = getId(quiz?.lesson);

    const handleSelect = (questionIndex, selectedOption) => {
        if (attempt) {
            return;
        }

        setAnswers((current) => ({
            ...current,
            [questionIndex]: selectedOption
        }));
    };

    const handleSubmit = async () => {
        if (answeredCount !== totalQuestions) {
            toast.error("Please answer every question before submitting.");
            return;
        }

        try {
            setSubmitting(true);

            const payload = Object.entries(answers).map(([questionIndex, selectedOption]) => ({
                questionIndex: Number(questionIndex),
                selectedOption
            }));

            const response = await submitQuiz(quizId, payload);

            setAttempt(response.data.attempt);
            toast.success("Quiz submitted");
        } catch (error) {
            toast.error(extractErrorMessage(error, "Unable to submit quiz"));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <DashboardLayout
            title={quiz?.title || "Quiz"}
            subtitle="Answer each question and submit when you are ready."
        >
            {loading ? (
                <Loader label="Loading quiz" />
            ) : quiz ? (
                <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
                    <div className="space-y-5">
                        {attempt && <ResultCard attempt={attempt} />}

                        {(quiz.questions || []).map((question, index) => (
                            <Question
                                key={question._id || index}
                                question={question}
                                index={index}
                                selectedOption={answers[index]}
                                onSelect={handleSelect}
                            />
                        ))}
                    </div>

                    <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                        <h2 className="text-lg font-black text-slate-950">Quiz status</h2>
                        <div className="mt-5 space-y-4">
                            <div>
                                <div className="flex justify-between text-sm font-bold text-slate-700">
                                    <span>Answered</span>
                                    <span>
                                        {answeredCount}/{totalQuestions}
                                    </span>
                                </div>
                                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full bg-blue-600"
                                        style={{
                                            width: `${totalQuestions ? (answeredCount / totalQuestions) * 100 : 0}%`
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="rounded-lg bg-slate-50 p-4">
                                <p className="text-sm font-bold text-slate-500">Time remaining</p>
                                <p className="mt-1 text-2xl font-black text-slate-950">
                                    {timeLeft === null ? "--:--" : formatTime(timeLeft)}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={submitting || Boolean(attempt)}
                                className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                            >
                                {attempt ? "Submitted" : submitting ? "Submitting..." : "Submit quiz"}
                            </button>

                            {lessonId && (
                                <Link
                                    to={`/student/lessons/${lessonId}`}
                                    className="block rounded-lg border border-slate-300 px-5 py-3 text-center text-sm font-black text-slate-700 transition hover:bg-slate-100"
                                >
                                    Back to lesson
                                </Link>
                            )}
                        </div>
                    </aside>
                </div>
            ) : (
                <div className="rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
                    <h2 className="text-2xl font-black text-slate-950">Quiz not found</h2>
                    <Link className="mt-5 inline-block font-bold text-blue-700" to="/student/courses">
                        Back to my courses
                    </Link>
                </div>
            )}
        </DashboardLayout>
    );
}

export default QuizPage;
