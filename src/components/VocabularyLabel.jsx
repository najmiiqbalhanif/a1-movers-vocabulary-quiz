export default function VocabularyLabel({ visual, word, className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border-[3px] border-black bg-white px-4 py-2 text-lg font-black text-slate-900 shadow-[4px_4px_0_#111] ${className}`}
    >
      {visual && <span className="text-3xl leading-none">{visual}</span>}
      <span>{word}</span>
    </div>
  );
}
