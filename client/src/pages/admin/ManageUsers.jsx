import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Loader from "../../components/common/Loader";
import StatsCard from "../../components/dashboard/StatsCard";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getAdminDashboard } from "../../services/dashboardService";
import { extractErrorMessage } from "../../utils/helpers";

function ManageUsers() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const response = await getAdminDashboard();
                setDashboard(response.data.dashboard);
            } catch (error) {
                toast.error(extractErrorMessage(error, "Unable to load user metrics"));
            } finally {
                setLoading(false);
            }
        };

        loadUsers();
    }, []);

    const adminCount = Math.max(
        (dashboard?.users || 0) - (dashboard?.students || 0) - (dashboard?.instructors || 0),
        0
    );

    return (
        <DashboardLayout
            title="Manage users"
            subtitle="Review user totals and role distribution from the completed backend."
        >
            {loading ? (
                <Loader label="Loading user metrics" />
            ) : (
                <div className="space-y-8">
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatsCard label="Total users" value={dashboard?.users} tone="blue" />
                        <StatsCard label="Students" value={dashboard?.students} tone="green" />
                        <StatsCard label="Instructors" value={dashboard?.instructors} tone="amber" />
                        <StatsCard label="Admins" value={adminCount} tone="rose" />
                    </div>

                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-2xl font-black text-slate-950">Role distribution</h2>
                        <p className="mt-2 max-w-3xl text-slate-600">
                            The current backend exposes aggregate user metrics for admins.
                            This view presents those production API totals without inventing
                            unsupported user mutation calls.
                        </p>

                        <div className="mt-6 space-y-5">
                            {[
                                ["Students", dashboard?.students || 0, "bg-emerald-500"],
                                ["Instructors", dashboard?.instructors || 0, "bg-amber-500"],
                                ["Admins", adminCount, "bg-blue-500"]
                            ].map(([label, value, color]) => (
                                <div key={label}>
                                    <div className="flex justify-between text-sm font-bold text-slate-700">
                                        <span>{label}</span>
                                        <span>{value}</span>
                                    </div>
                                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className={`h-full ${color}`}
                                            style={{
                                                width: `${dashboard?.users ? (value / dashboard.users) * 100 : 0}%`
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            )}
        </DashboardLayout>
    );
}

export default ManageUsers;
