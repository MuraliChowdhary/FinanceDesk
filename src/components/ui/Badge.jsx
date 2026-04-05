
export default function Badge({ type }) {
  const styles =
    type === "income"
      ? "bg-emerald-50 text-emerald-600"
      : "bg-red-50 text-red-500";

  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${styles}`}>
      {type === "income" ? "Income" : "Expense"}
    </span>
  );
}