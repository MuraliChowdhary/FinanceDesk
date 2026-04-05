import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useApp } from "../../context/AppContext";
import { getCategoryBreakdown } from "../../utils/statsHelpers";
import { formatCurrency } from "../../utils/formatters";

// One color per category — muted palette that fits the white theme
const COLORS = [
    "#1d4ed8", "#0891b2", "#059669", "#d97706",
    "#7c3aed", "#db2777", "#ea580c", "#65a30d", "#6b7280",
];

function CustomTooltip({ active, payload }) {
    if (!active || !payload?.length) return null;
return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-md p-3 text-xs">
        <p className="font-semibold text-gray-700">{payload[0].name}</p>
        <p className="text-gray-500">{formatCurrency(payload[0].value)}</p>
    </div>
    );
}

export default function SpendingBreakdownChart() {
    const { transactions } = useApp();
    const data = getCategoryBreakdown(transactions);

    return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm font-semibold text-gray-800 mb-1">Spending by Category</p>
        <p className="text-xs text-gray-400 mb-4">Where your money is going</p>

    <div className="flex flex-col sm:flex-row items-center gap-6">
        <ResponsiveContainer width={180} height={180}>
        <PieChart>
            <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
            >
            {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
        </PieChart>
        </ResponsiveContainer>

      
        <div className="flex flex-col gap-2 flex-1">
        {data.map((item, i) => (
            <div key={item.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
                <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: COLORS[i % COLORS.length] }}
                />
                <span className="text-gray-600">{item.name}</span>
            </div>
            <span className="text-gray-500 font-medium">{formatCurrency(item.value)}</span>
            </div>
        ))}
        </div>
    </div>
    </div>
  );
}