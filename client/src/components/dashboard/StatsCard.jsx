function StatsCard({ label, value, helper, tone = "blue" }) {
    const tones = {
        blue: "border-blue-100 bg-blue-50 text-blue-700",
        green: "border-emerald-100 bg-emerald-50 text-emerald-700",
        amber: "border-amber-100 bg-amber-50 text-amber-700",
        slate: "border-slate-200 bg-white text-slate-700",
        rose: "border-rose-100 bg-rose-50 text-rose-700"
    };

    return (
        <div className={`rounded-lg border p-5 shadow-sm ${tones[tone] || tones.blue}`}>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                {label}
            </p>
            <p className="mt-3 text-3xl font-bold text-slate-950">{value ?? 0}</p>
            {helper && (
                <p className="mt-2 text-sm font-medium text-slate-500">
                    {helper}
                </p>
            )}
        </div>
    );
}

export default StatsCard;
