function Loader({ label = "Loading" }) {
    return (
        <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 text-slate-600">
            <div className="h-11 w-11 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
            <p className="text-sm font-medium">{label}</p>
        </div>
    );
}

export default Loader;
