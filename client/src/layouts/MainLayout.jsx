import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function MainLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-950">
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}

export default MainLayout;
