import { CATEGORIES } from "../../data/mockData";

export default function TransactionFilters({ filters, onChange }) {
  function handle(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-wrap gap-3 items-center">
    
      <input
        type="text"
        placeholder="Search transactions..."
        value={filters.search}
        onChange={(e) => handle("search", e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-2 flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-gray-200 placeholder:text-gray-400"
      />

      
      <select
        value={filters.category}
        onChange={(e) => handle("category", e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        <option value="">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

    
      <select
        value={filters.type}
        onChange={(e) => handle("type", e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

    
      <select
        value={filters.sort}
        onChange={(e) => handle("sort", e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="amount-desc">Highest Amount</option>
        <option value="amount-asc">Lowest Amount</option>
      </select>

      
      {(filters.search || filters.category || filters.type) && (
        <button
          onClick={() => onChange({ search: "", category: "", type: "", sort: "date-desc" })}
          className="text-xs text-gray-400 hover:text-gray-600 underline"
        >
          Clear
        </button>
      )}
    </div>
  );
}