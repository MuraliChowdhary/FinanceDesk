import Badge from "../ui/Badge";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { useApp } from "../../context/AppContext";

export default function TransactionItem({ transaction }) {
  const { role, deleteTransaction } = useApp();
  const { id, date, description, category, amount, type } = transaction;

  return (
    <div className="flex items-center justify-between py-3.5 border-b border-gray-50 last:border-0 group">
      <div className="flex items-center gap-4">
         
        <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-gray-500">
            {category.slice(0, 1)}
          </span>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-800">{description}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {category} · {formatDate(date)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Badge type={type} />
        <span
          className={`text-sm font-semibold tabular-nums ${
            type === "income" ? "text-emerald-600" : "text-gray-800"
          }`}
        >
          {type === "income" ? "+" : "-"}
          {formatCurrency(amount)}
        </span>

        
        {role === "admin" && (
          <button
            onClick={() => deleteTransaction(id)}
            className="text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 ml-1"
            title="Delete transaction"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}