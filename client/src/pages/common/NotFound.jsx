import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

function NotFound() {
    return (
        <MainLayout>
            <section className="mx-auto flex min-h-[calc(100vh-148px)] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
                <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                    404
                </p>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                    Page not found
                </h1>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                    The page you are looking for does not exist or has moved.
                </p>
                <Link
                    to="/"
                    className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-sm font-black text-white transition hover:bg-blue-700"
                >
                    Go home
                </Link>
            </section>
        </MainLayout>
    );
}

export default NotFound;
