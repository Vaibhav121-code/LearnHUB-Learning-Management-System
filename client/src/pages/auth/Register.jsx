import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import MainLayout from "../../layouts/MainLayout";
import { register as registerUser } from "../../services/authService";
import { extractErrorMessage } from "../../utils/helpers";

function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: "student"
        }
    });

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            await registerUser(data);

            toast.success("Account created. Please login.");
            navigate("/login");
        } catch (error) {
            toast.error(extractErrorMessage(error, "Registration failed"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            <section className="mx-auto grid min-h-[calc(100vh-148px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_520px] lg:px-8">
                <div className="max-w-2xl">
                    <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                        Join LearnHub
                    </p>
                    <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                        Create your learning workspace in minutes.
                    </h1>
                    <p className="mt-5 text-lg leading-8 text-slate-600">
                        Students can enroll and complete lessons. Instructors can create
                        courses, manage lessons, and publish quizzes from one dashboard.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                    <div>
                        <h2 className="text-2xl font-black text-slate-950">Create account</h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Choose the role you want to start with.
                        </p>
                    </div>

                    <div className="mt-6 space-y-5">
                        <div>
                            <label htmlFor="name" className="text-sm font-bold text-slate-700">
                                Full name
                            </label>
                            <input
                                id="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Your name"
                                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                {...register("name", {
                                    required: "Name is required",
                                    minLength: {
                                        value: 2,
                                        message: "Name must be at least 2 characters"
                                    }
                                })}
                            />
                            {errors.name && (
                                <p className="mt-2 text-sm font-medium text-rose-600">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="email" className="text-sm font-bold text-slate-700">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^\S+@\S+\.\S+$/,
                                        message: "Enter a valid email address"
                                    }
                                })}
                            />
                            {errors.email && (
                                <p className="mt-2 text-sm font-medium text-rose-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="role" className="text-sm font-bold text-slate-700">
                                Account type
                            </label>
                            <select
                                id="role"
                                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                {...register("role")}
                            >
                                <option value="student">Student</option>
                                <option value="instructor">Instructor</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="password" className="text-sm font-bold text-slate-700">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                autoComplete="new-password"
                                placeholder="Minimum 6 characters"
                                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Minimum 6 characters"
                                    }
                                })}
                            />
                            {errors.password && (
                                <p className="mt-2 text-sm font-medium text-rose-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                    >
                        {loading ? "Creating account..." : "Register"}
                    </button>

                    <p className="mt-5 text-center text-sm text-slate-600">
                        Already have an account?{" "}
                        <Link to="/login" className="font-bold text-blue-700 hover:text-blue-800">
                            Login
                        </Link>
                    </p>
                </form>
            </section>
        </MainLayout>
    );
}

export default Register;
