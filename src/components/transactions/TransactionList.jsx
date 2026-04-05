import { useState, useMemo } from "react";
import { useApp } from "../../context/AppContext";
import TransactionItem from "./TransactionItem";
import TransactionFilters from "./TransactionFilters";
import AddTransactionModal from "./AddTransactionModal";
import EmptyState from "../ui/EmptyState";

const defaultFilters = {
  search: "",
  category: "",
  type: "",
  sort: "date-desc",
};

export default function TransactionList() {
  const { transactions, role } = useApp();
  const [filters, setFilters] = useState(defaultFilters);
  const [showModal, setShowModal] = useState(false);

  
  const filtered = useMemo(() => {
    let result = [...transactions];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    if (filters.category) {
      result = result.filter((t) => t.category === filters.category);
    }

    if (filters.type) {
      result = result.filter((t) => t.type === filters.type);
    }

    switch (filters.sort) {
      case "date-asc":
        result.sort((a, b) => a.date.localeCompare(b.date));
        break;
      case "amount-desc":
        result.sort((a, b) => b.amount - a.amount);
        break;
      case "amount-asc":
        result.sort((a, b) => a.amount - b.amount);
        break;
      default: 
        result.sort((a, b) => b.date.localeCompare(a.date));
    }

    return result;
  }, [transactions, filters]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Transactions</h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {filtered.length} of {transactions.length} entries
          </p>
        </div>

        
        {role === "admin" && (
          <button
            onClick={() => setShowModal(true)}
            className="text-xs font-medium bg-gray-900 text-white px-3.5 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            + Add Transaction
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="mb-4">
          <TransactionFilters filters={filters} onChange={setFilters} />
        </div>

        {filtered.length === 0 ? (
          <EmptyState message="No transactions match your filters." />
        ) : (
          <div>
            {filtered.map((t) => (
              <TransactionItem key={t.id} transaction={t} />
            ))}
          </div>
        )}
      </div>

      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}