import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import { useApp } from "../../context/AppContext";
import { getMonthlyData } from "../../utils/statsHelpers";
import { formatCurrency } from "../../utils/formatters";


function CustomTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-md p-3 text-xs">
    <p className="font-semibold text-gray-700 mb-1">{label}</p>
    {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }}>
        {entry.name}: {formatCurrency(entry.value)}
        </p>
    ))}
    </div>
 );
}

export default function BalanceTrendChart() {
    const { transactions } = useApp();
    const data = getMonthlyData(transactions);

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm font-semibold text-gray-800 mb-1">Monthly Overview</p>
        <p className="text-xs text-gray-400 mb-5">Income vs expenses by month</p>

    <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={4} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
        <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
        />
        <YAxis
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }}
        />
        <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="expenses" name="Expenses" fill="#f87171" radius={[4, 4, 0, 0]} />
        </BarChart>
    </ResponsiveContainer>
    </div>
    );
}