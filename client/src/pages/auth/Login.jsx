import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import MainLayout from "../../layouts/MainLayout";
import { login } from "../../services/authService";
import useAuth from "../../hooks/useAuth";
import { extractErrorMessage, getDashboardPath } from "../../utils/helpers";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, setUser } = useAuth();
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            email: "",
            password: ""
        }
    });

    useEffect(() => {
        if (user) {
            navigate(getDashboardPath(user.role), { replace: true });
        }
    }, [navigate, user]);

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const response = await login(data);
            const nextUser = response.data.user;

            localStorage.setItem("token", response.data.token);
            setUser(nextUser);

            toast.success("Login successful");

            const destination = location.state?.from || getDashboardPath(nextUser.role);
            navigate(destination, { replace: true });
        } catch (error) {
            toast.error(extractErrorMessage(error, "Login failed"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            <section className="mx-auto grid min-h-[calc(100vh-148px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
                <div className="max-w-2xl">
                    <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                        Welcome back
                    </p>
                    <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                        Pick up exactly where your learning left off.
                    </h1>
                    <p className="mt-5 text-lg leading-8 text-slate-600">
                        Sign in to continue courses, manage lessons, review quiz results,
                        or monitor platform activity from your role-specific dashboard.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                    <div>
                        <h2 className="text-2xl font-black text-slate-950">Login</h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Access your LearnHub account.
                        </p>
                    </div>

                    <div className="mt-6 space-y-5">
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
                            <label htmlFor="password" className="text-sm font-bold text-slate-700">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                {...register("password", {
                                    required: "Password is required"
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
                        {loading ? "Signing in..." : "Login"}
                    </button>

                    <p className="mt-5 text-center text-sm text-slate-600">
                        New to LearnHub?{" "}
                        <Link to="/register" className="font-bold text-blue-700 hover:text-blue-800">
                            Create an account
                        </Link>
                    </p>
                </form>
            </section>
        </MainLayout>
    );
}

export default Login;
