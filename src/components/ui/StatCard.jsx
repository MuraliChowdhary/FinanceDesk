
export default function StatCard({ label, value, sub, accent }) {
    return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-2">
    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
    {label}
    </p>
    <p className={`text-2xl font-semibold ${accent || "text-gray-900"}`}>
        {value}
    </p>
    {sub && <p className="text-xs text-gray-400">{sub}</p>}
    </div>
    );
}