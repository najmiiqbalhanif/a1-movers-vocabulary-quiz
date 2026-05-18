import { CheckCircle2, Lock, PlayCircle } from "lucide-react";

export default function LessonCard({ lesson, locked, completed, onSelect }) {
  return (
    <button
      onClick={onSelect}
      disabled={locked}
      className={`group flex min-h-64 flex-col overflow-hidden rounded-[2rem] bg-white text-left shadow-soft ring-1 ring-white/70 transition ${
        locked ? "cursor-not-allowed opacity-65" : "hover:-translate-y-1 hover:shadow-xl"
      }`}
    >
      <div className={`flex flex-1 items-center justify-center bg-gradient-to-br ${lesson.color} p-8`}>
        <div className="grid size-28 place-items-center rounded-[2rem] bg-white/85 text-6xl shadow-lg">
          {locked ? <Lock className="size-14 text-slate-500" /> : lesson.illustration}
        </div>
      </div>
      <div className="w-full p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className={`rounded-full px-3 py-1 text-sm font-extrabold ${lesson.accent}`}>
            Lesson {lesson.id}
          </span>
          {completed ? (
            <CheckCircle2 className="size-7 text-emerald-500" />
          ) : locked ? (
            <Lock className="size-6 text-slate-400" />
          ) : (
            <PlayCircle className="size-7 text-indigo-500 transition group-hover:scale-110" />
          )}
        </div>
        <h3 className="text-2xl font-black text-slate-800">{lesson.title}</h3>
        <p className="mt-1 text-base font-bold text-slate-500">{lesson.subtitle}</p>
      </div>
    </button>
  );
}
