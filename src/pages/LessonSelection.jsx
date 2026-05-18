import { RotateCcw, UserRound } from "lucide-react";
import Button from "../components/Button.jsx";
import LessonCard from "../components/LessonCard.jsx";
import MascotImage from "../components/MascotImage.jsx";
import WorkbookTitle from "../components/WorkbookTitle.jsx";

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
      <header className="relative mb-10 overflow-hidden rounded-[2rem] bg-white p-5 sm:p-8">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-4 py-2 text-base font-black text-purple-700 shadow-[4px_4px_0_#111]">
            <UserRound className="size-4" />
            Hello, {playerName}
          </div>
          <WorkbookTitle className="text-5xl sm:text-7xl">Today, I will learn...</WorkbookTitle>
          <div className="workbook-divider mt-5 max-w-4xl" />
        </div>
        <MascotImage type="peeking" className="absolute -right-5 -top-5 hidden w-44 rotate-12 md:block" />
        <Button variant="secondary" onClick={onReset} className="mt-6">
          <RotateCcw className="size-5" />
          Reset Progress
        </Button>
      </header>

      <section className="grid gap-8 md:grid-cols-3">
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
