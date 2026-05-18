import { Home, RotateCcw, StepForward } from "lucide-react";
import Button from "../components/Button.jsx";
import MascotImage from "../components/MascotImage.jsx";
import WorkbookTitle from "../components/WorkbookTitle.jsx";

export default function CompletionPage({ playerName, lesson, isLastLesson, onHome, onNextLesson, onPlayAgain }) {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-5xl place-items-center px-5 py-8">
      <section className="relative w-full overflow-hidden rounded-[2.5rem] border-[4px] border-black bg-white text-center shadow-[8px_8px_0_#111]">
        <MascotImage type="hanging" className="absolute -right-8 -top-10 w-40 rotate-12 sm:w-56" />
        <div className="grid min-h-56 place-items-center bg-purple-50 p-8">
          <WorkbookTitle className="text-6xl sm:text-8xl">Well done!</WorkbookTitle>
          <div className="mt-6 rounded-[2rem] border-[3px] border-black bg-white px-6 py-5 text-5xl shadow-[5px_5px_0_#111] sm:text-6xl">
            ⭐⭐⭐⭐⭐
          </div>
        </div>
        <div className="p-8">
          <h1 className="text-5xl font-black text-slate-950">Good job, {playerName}!</h1>
          <p className="mt-4 text-3xl font-black text-purple-600">You got 5 stars!</p>
          <p className="mt-2 text-xl font-black text-slate-700">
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
