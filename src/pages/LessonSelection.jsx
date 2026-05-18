import { RotateCcw, UserRound } from "lucide-react";
import Button from "../components/Button.jsx";
import LessonCard from "../components/LessonCard.jsx";

export default function LessonSelection({
  playerName,
  lessons,
  completedLessons,
  onSelectLesson,
  onReset,
}) {
  function isLocked(lessonId) {
    return lessonId > 1 && !completedLessons.includes(lessonId - 1);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-5 py-8">
      <header className="mb-8 flex flex-col gap-4 rounded-[2rem] bg-white/80 p-5 shadow-soft ring-1 ring-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-sm font-extrabold text-indigo-700">
            <UserRound className="size-4" />
            Hello, {playerName}
          </div>
          <h1 className="text-4xl font-black text-slate-900 sm:text-5xl">Choose a Lesson</h1>
        </div>
        <Button variant="secondary" onClick={onReset} className="sm:self-end">
          <RotateCcw className="size-5" />
          Reset Progress
        </Button>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            locked={isLocked(lesson.id)}
            completed={completedLessons.includes(lesson.id)}
            onSelect={() => onSelectLesson(lesson)}
          />
        ))}
      </section>
    </main>
  );
}
