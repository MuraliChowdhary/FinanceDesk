
export default function EmptyState({ message = "No data found." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
      <svg
        className="w-10 h-10 mb-3 opacity-40"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 17v-2m3 2v-4m3 4v-6M4 20h16a1 1 0 001-1V7a1 1 0 00-.293-.707l-4-4A1 1 0 0016 2H4a1 1 0 00-1 1v16a1 1 0 001 1z"
        />
      </svg>
      <p className="text-sm">{message}</p>
    </div>
  );
}