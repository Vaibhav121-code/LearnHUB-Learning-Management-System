import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import heroImage from "../../assets/hero.png";

function Home() {
    return (
        <MainLayout>
            <section
                className="relative min-h-[680px] overflow-hidden bg-slate-950"
                style={{
                    backgroundImage: `linear-gradient(90deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.58), rgba(15, 23, 42, 0.3)), url(${heroImage})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover"
                }}
            >
                <div className="mx-auto flex min-h-[680px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
                    <div className="max-w-3xl text-white">
                        <p className="text-sm font-bold uppercase tracking-wide text-blue-200">
                            Production learning management
                        </p>
                        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                            LearnHub
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl">
                            A focused LMS for students, instructors, and admins to run
                            courses, lessons, quizzes, progress, and enrollment workflows.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link
                                to="/courses"
                                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                            >
                                Browse courses
                            </Link>
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-black text-slate-950 transition hover:bg-slate-100"
                            >
                                Create account
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-5 md:grid-cols-3">
                    {[
                        ["Students", "Enroll in courses, track progress, complete lessons, and submit quizzes."],
                        ["Instructors", "Create courses, organize lessons, and publish assessments quickly."],
                        ["Admins", "Monitor users, courses, lessons, quizzes, and enrollment health."]
                    ].map(([title, description]) => (
                        <article
                            key={title}
                            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <h2 className="text-xl font-black text-slate-950">{title}</h2>
                            <p className="mt-3 leading-7 text-slate-600">{description}</p>
                        </article>
                    ))}
                </div>
            </section>
        </MainLayout>
    );
}

export default Home;
