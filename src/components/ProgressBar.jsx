export default function ProgressBar({ current, total, label }) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-base font-black text-slate-900">
        <span>{label}</span>
        <span>
          {current}/{total}
        </span>
      </div>
      <div className="h-5 overflow-hidden rounded-full border-[3px] border-black bg-white">
        <div
          className="h-full rounded-full bg-purple-500 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
