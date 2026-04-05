import { useApp } from "../../context/AppContext";

export default function Navbar() {
  const { role, setRole } = useApp();

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-gray-900 rounded-lg flex items-center justify-center">
          <span className="text-white text-xs font-bold">F</span>
        </div>
        <span className="text-sm font-semibold text-gray-800">FinanceDesk</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400">Viewing as</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="text-xs font-medium border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 cursor-pointer"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {role === "admin" && (
          <span className="text-xs bg-amber-50 text-amber-600 border border-amber-100 px-2 py-0.5 rounded-full font-medium">
            Admin Mode
          </span>
        )}
      </div>
    </header>
  );
}