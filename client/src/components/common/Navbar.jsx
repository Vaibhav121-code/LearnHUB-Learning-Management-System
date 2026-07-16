import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { getDashboardPath } from "../../utils/helpers";

function Navbar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-bold transition ${
            isActive
                ? "bg-blue-50 text-blue-700"
                : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
        }`;

    const handleLogout = () => {
        logout();
        setOpen(false);
        navigate("/");
    };

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link to="/" className="text-2xl font-black tracking-tight text-blue-700">
                    LearnHub
                </Link>

                <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 md:hidden"
                >
                    Menu
                </button>

                <nav className="hidden items-center gap-2 md:flex">
                    <NavLink to="/" className={linkClass}>
                        Home
                    </NavLink>
                    <NavLink to="/courses" className={linkClass}>
                        Courses
                    </NavLink>
                    {user ? (
                        <>
                            <NavLink to={getDashboardPath(user.role)} className={linkClass}>
                                Dashboard
                            </NavLink>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-700"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className={linkClass}>
                                Login
                            </NavLink>
                            <Link
                                to="/register"
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </nav>
            </div>

            {open && (
                <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
                    <div className="flex flex-col gap-2">
                        <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
                            Home
                        </NavLink>
                        <NavLink to="/courses" className={linkClass} onClick={() => setOpen(false)}>
                            Courses
                        </NavLink>
                        {user ? (
                            <>
                                <NavLink
                                    to={getDashboardPath(user.role)}
                                    className={linkClass}
                                    onClick={() => setOpen(false)}
                                >
                                    Dashboard
                                </NavLink>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="rounded-lg bg-slate-900 px-4 py-2 text-left text-sm font-bold text-white"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>
                                    Login
                                </NavLink>
                                <NavLink to="/register" className={linkClass} onClick={() => setOpen(false)}>
                                    Register
                                </NavLink>
                            </>
                        )}
                    </div>
                </nav>
            )}
        </header>
    );
}

export default Navbar;
