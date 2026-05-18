import { CheckCircle2, Lock, PlayCircle } from "lucide-react";
import VocabularyLabel from "./VocabularyLabel.jsx";

export default function LessonCard({ lesson, locked, completed, onSelect }) {
  return (
    <button
      onClick={onSelect}
      disabled={locked}
      className={`group flex min-h-[24rem] flex-col overflow-hidden rounded-[2rem] border-[4px] bg-white text-left shadow-[8px_8px_0_#111] transition ${
        locked
          ? "cursor-not-allowed border-slate-300 opacity-60"
          : "border-purple-500 hover:-translate-y-1"
      }`}
    >
      <div className="relative flex flex-1 items-center justify-center bg-purple-50 p-4">
        {lesson.sceneImage ? (
          <img
            src={lesson.sceneImage}
            alt=""
            className="h-48 w-full rounded-3xl border-[3px] border-black object-cover"
          />
        ) : (
          <div className="grid h-48 w-full place-items-center rounded-3xl border-[3px] border-black bg-white text-7xl">
            {lesson.illustration}
          </div>
        )}
        <div className="absolute left-6 top-6">
          <VocabularyLabel word={`Lesson ${lesson.id}`} />
        </div>
        {locked && (
          <div className="absolute inset-0 grid place-items-center bg-white/70">
            <div className="grid size-24 place-items-center rounded-full border-[3px] border-black bg-white shadow-[5px_5px_0_#111]">
              <Lock className="size-12 text-slate-600" />
            </div>
          </div>
        )}
      </div>
      <div className="w-full p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-black text-purple-700">
            Workbook page
          </span>
          {completed ? (
            <CheckCircle2 className="size-7 text-emerald-600" />
          ) : locked ? (
            <Lock className="size-6 text-slate-500" />
          ) : (
            <PlayCircle className="size-7 text-purple-600 transition group-hover:scale-110" />
          )}
        </div>
        <h3 className="text-3xl font-black text-slate-950">{lesson.title}</h3>
        <p className="mt-1 text-lg font-black text-slate-600">{lesson.subtitle}</p>
      </div>
    </button>
  );
}
