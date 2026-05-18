import { Home, RotateCcw, StepForward } from "lucide-react";
import Button from "../components/Button.jsx";

export default function CompletionPage({ playerName, lesson, isLastLesson, onHome, onNextLesson, onPlayAgain }) {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-3xl place-items-center px-5 py-8">
      <section className="w-full overflow-hidden rounded-[2.5rem] bg-white text-center shadow-soft ring-1 ring-white">
        <div className={`grid min-h-56 place-items-center bg-gradient-to-br ${lesson.color} p-8`}>
          <div className="rounded-[2rem] bg-white/85 px-6 py-5 text-6xl shadow-lg">
            ⭐⭐⭐⭐⭐
          </div>
        </div>
        <div className="p-8">
          <h1 className="text-5xl font-black text-slate-900">Good job, {playerName}!</h1>
          <p className="mt-4 text-2xl font-black text-amber-500">You got 5 stars!</p>
          <p className="mt-2 text-lg font-bold text-slate-500">
            Lesson {lesson.id}: {lesson.title} is complete.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="secondary" onClick={onHome}>
              <Home className="size-5" />
              Home
            </Button>
            {isLastLesson ? (
              <Button onClick={onPlayAgain}>
                <RotateCcw className="size-5" />
                Play Again
              </Button>
            ) : (
              <Button onClick={onNextLesson}>
                <StepForward className="size-5" />
                Next Lesson
              </Button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
