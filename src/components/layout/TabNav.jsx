const tabs = ["Dashboard", "Transactions", "Insights"];

export default function TabNav({ active, onChange }) {
  return (
    <nav className="flex gap-1 px-6 pt-5 pb-0 border-b border-gray-100 bg-white">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`text-sm px-4 py-2 font-medium rounded-t-lg transition-colors ${
            active === tab
              ? "text-gray-900 border-b-2 border-gray-900 -mb-px"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
}