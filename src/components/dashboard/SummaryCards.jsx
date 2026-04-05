import StatCard from "../ui/StatCard";
import { formatCurrency } from "../../utils/formatters";
import {
  getBalance,
  getTotalIncome,
  getTotalExpenses,
  getSavingsRate,
} from "../../utils/statsHelpers";
import { useApp } from "../../context/AppContext";

export default function SummaryCards() {
    const { transactions } = useApp();

    const balance = getBalance(transactions);
    const income = getTotalIncome(transactions);
    const expenses = getTotalExpenses(transactions);
    const savingsRate = getSavingsRate(transactions);

    return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <StatCard
        label="Total Balance"
        value={formatCurrency(balance)}
        sub="All time net"
        accent={balance >= 0 ? "text-gray-900" : "text-red-500"}
    />
    <StatCard
        label="Total Income"
        value={formatCurrency(income)}
        sub="All time"
        accent="text-emerald-600"
    />
    <StatCard
        label="Total Expenses"
        value={formatCurrency(expenses)}
        sub="All time"
        accent="text-red-500"
    />
    <StatCard
        label="Savings Rate"
        value={`${savingsRate}%`}
        sub="Income saved overall"
    />
    </div>
);
}