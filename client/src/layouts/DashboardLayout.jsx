import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getDashboardPath } from "../utils/helpers";

const navigation = {
    student: [
        { label: "Dashboard", to: "/student/dashboard" },
        { label: "My courses", to: "/student/courses" },
        { label: "Browse", to: "/courses" }
    ],
    instructor: [
        { label: "Dashboard", to: "/instructor/dashboard" },
        { label: "Create course", to: "/instructor/courses/new" },
        { label: "Browse", to: "/courses" }
    ],
    admin: [
        { label: "Dashboard", to: "/admin/dashboard" },
        { label: "Courses", to: "/admin/courses" },
        { label: "Users", to: "/admin/users" }
    ]
};

function DashboardLayout({ children, title, subtitle }) {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const links = navigation[user?.role] || [];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-950">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <div>
                        <button
                            type="button"
                            onClick={() => navigate(getDashboardPath(user?.role))}
                            className="text-left text-2xl font-black text-blue-700"
                        >
                            LearnHub
                        </button>
                        <p className="mt-1 text-sm text-slate-500">
                            {user?.name} - {user?.role}
                        </p>
                    </div>

                    <nav className="flex flex-wrap gap-2">
                        {links.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `rounded-lg px-4 py-2 text-sm font-bold transition ${
                                        isActive
                                            ? "bg-blue-600 text-white"
                                            : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-700"
                        >
                            Logout
                        </button>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {(title || subtitle) && (
                    <div className="mb-8">
                        {title && (
                            <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                                {title}
                            </h1>
                        )}
                        {subtitle && (
                            <p className="mt-2 max-w-3xl text-slate-600">
                                {subtitle}
                            </p>
                        )}
                    </div>
                )}

                {children}
            </main>
        </div>
    );
}

export default DashboardLayout;
