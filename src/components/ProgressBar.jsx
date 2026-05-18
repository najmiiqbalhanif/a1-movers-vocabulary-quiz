export default function ProgressBar({ current, total, label }) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm font-extrabold text-slate-600">
        <span>{label}</span>
        <span>
          {current}/{total}
        </span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-white shadow-inner ring-1 ring-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 via-indigo-500 to-cyan-400 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
