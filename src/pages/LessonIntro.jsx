import { ArrowLeft, Gamepad2 } from "lucide-react";
import Button from "../components/Button.jsx";

export default function LessonIntro({ lesson, onBack, onStart }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-5 py-8">
      <section className="w-full rounded-[2.5rem] bg-white/80 p-5 shadow-soft ring-1 ring-white sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Button variant="secondary" onClick={onBack}>
            <ArrowLeft className="size-5" />
            Home
          </Button>
          <span className={`rounded-full px-4 py-2 text-base font-black ${lesson.accent}`}>
            Lesson {lesson.id}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className={`grid min-h-80 place-items-center rounded-[2rem] bg-gradient-to-br ${lesson.color} p-6 text-center`}>
            <div className="grid size-48 place-items-center rounded-[2rem] bg-white/80 text-8xl shadow-lg sm:size-60 sm:text-9xl">
              {lesson.illustration}
            </div>
          </div>

          <div>
            <h1 className="text-5xl font-black leading-tight text-slate-900">{lesson.title}</h1>
            <p className="mt-3 text-xl font-bold text-slate-600">{lesson.subtitle}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {lesson.vocabulary.map((item) => (
                <div
                  key={item.word}
                  className="flex items-center gap-3 rounded-3xl bg-white p-3 shadow-md ring-1 ring-slate-100"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-slate-50 text-3xl">
                    {item.visual}
                  </span>
                  <span className="text-base font-black text-slate-700">{item.word}</span>
                </div>
              ))}
            </div>
            <Button onClick={onStart} className="mt-8 w-full sm:w-auto">
              <Gamepad2 className="size-5" />
              Let's Play!
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
