import { useApp } from "../../context/AppContext";
import {
  getTopCategory,
  getMonthlyComparison,
  getBiggestExpense,
  getSavingsRate,
  getTotalIncome,
  getTotalExpenses,
} from "../../utils/statsHelpers";
import { formatCurrency, formatDate } from "../../utils/formatters";

function InsightCard({ title, value, description, highlight }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">{title}</p>
      <p className={`text-xl font-semibold mb-1 ${highlight || "text-gray-900"}`}>
        {value}
      </p>
      <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}

export default function InsightsSection() {
  const { transactions } = useApp();

  const topCategory = getTopCategory(transactions);
  const comparison = getMonthlyComparison(transactions);
  const biggestExpense = getBiggestExpense(transactions);
  const savingsRate = getSavingsRate(transactions);
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-gray-800">Insights</h2>
        <p className="text-xs text-gray-400 mt-0.5">What your spending data tells you</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topCategory && (
          <InsightCard
            title="Highest Spending Category"
            value={topCategory.name}
            description={`You've spent ${formatCurrency(topCategory.value)} on ${topCategory.name} overall. This is your biggest expense area.`}
            highlight="text-red-500"
          />
        )}

        {comparison && (
          <InsightCard
            title="Month-over-Month Expenses"
            value={`${comparison.pct > 0 ? "+" : ""}${comparison.pct}%`}
            description={`Expenses went from ${formatCurrency(comparison.previous.expenses)} (${comparison.previous.month}) to ${formatCurrency(comparison.current.expenses)} (${comparison.current.month}).`}
            highlight={comparison.pct > 0 ? "text-red-500" : "text-emerald-600"}
          />
        )}

        {biggestExpense && (
          <InsightCard
            title="Biggest Single Expense"
            value={formatCurrency(biggestExpense.amount)}
            description={`"${biggestExpense.description}" on ${formatDate(biggestExpense.date)} — your largest transaction so far.`}
          />
        )}

        <InsightCard
          title="Savings Rate"
          value={`${savingsRate}%`}
          description={`You're saving ${savingsRate}% of your income. Financial advisors generally suggest aiming for at least 20%.`}
          highlight={savingsRate >= 20 ? "text-emerald-600" : "text-amber-500"}
        />

        <InsightCard
          title="Income vs Expenses Ratio"
          value={`${Math.round((expenses / income) * 100)}%`}
          description={`You're spending ${Math.round((expenses / income) * 100)}% of what you earn. Keeping this below 80% is a healthy target.`}
          highlight={expenses / income < 0.8 ? "text-emerald-600" : "text-red-500"}
        />

        <InsightCard
          title="Net Savings"
          value={formatCurrency(income - expenses)}
          description={`Your total savings across all tracked months after accounting for all income and expenses.`}
          highlight={income - expenses > 0 ? "text-emerald-600" : "text-red-500"}
        />
      </div>
    </div>
  );
}