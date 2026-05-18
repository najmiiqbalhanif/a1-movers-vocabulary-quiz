import { Home } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button.jsx";
import MascotImage from "../components/MascotImage.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import WorkbookTitle from "../components/WorkbookTitle.jsx";

export default function MultipleChoicePractice({ lesson, onHome, onComplete }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const questions = lesson.practice1;
  const question = questions[questionIndex];
  const isFinished = questionIndex >= questions.length;

  function handleAnswer(option) {
    setSelectedAnswer(option);
    if (option === question.answer) {
      setFeedback("Great job!");
      window.setTimeout(() => {
        setSelectedAnswer("");
        setFeedback("");
        setQuestionIndex((current) => current + 1);
      }, 650);
    } else {
      setFeedback("Try again!");
    }
  }

  if (isFinished) {
    return (
      <main className="mx-auto grid min-h-screen w-full max-w-3xl place-items-center px-5 py-8">
        <section className="relative w-full rounded-[2.5rem] border-[4px] border-black bg-white p-8 text-center shadow-[8px_8px_0_#111]">
          <MascotImage type="hanging" className="absolute -right-10 -top-16 w-36 rotate-12" />
          <div className="mx-auto grid size-36 place-items-center rounded-[2rem] border-[3px] border-black bg-amber-100 text-7xl">
            ⭐
          </div>
          <WorkbookTitle className="mt-6 text-6xl">Well done!</WorkbookTitle>
          <p className="mt-3 text-2xl font-black text-slate-900">
            You finished Practice 1 for {lesson.title}.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="secondary" onClick={onHome}>
              Home
            </Button>
            <Button onClick={onComplete}>Next Practice</Button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-5 py-8">
      <section className="w-full bg-white p-2 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Button variant="secondary" onClick={onHome}>
            <Home className="size-5" />
            Home
          </Button>
          <span className="rounded-full border-[3px] border-black bg-white px-4 py-2 text-sm font-black text-purple-700 shadow-[4px_4px_0_#111]">
            Practice 1
          </span>
        </div>

        <WorkbookTitle as="h1" className="text-5xl sm:text-7xl">Choose the word</WorkbookTitle>
        <p className="mt-4 text-2xl font-black text-slate-950">Look at the picture. Which word is correct?</p>
        <div className="workbook-divider my-6" />

        <ProgressBar
          current={questionIndex + 1}
          total={questions.length}
          label="Choose the word"
        />

        <div className="mt-8 text-center">
          <div className={`mx-auto grid size-56 place-items-center rounded-[2rem] border-[4px] border-black bg-gradient-to-br ${lesson.color} text-8xl shadow-[8px_8px_0_#111] sm:size-64 sm:text-9xl`}>
            {question.visual}
          </div>
          <h2 className="mt-8 text-4xl font-black text-slate-950">
            What is it?
          </h2>
        </div>

        <div className="choice-grid mt-8 grid gap-3">
          {question.options.map((option) => {
            const isCorrectPick = selectedAnswer === option && option === question.answer;
            const isWrongPick = selectedAnswer === option && option !== question.answer;

            return (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`min-h-20 rounded-3xl border-[3px] bg-white px-4 text-2xl font-black text-slate-950 shadow-[5px_5px_0_#111] transition hover:-translate-y-0.5 ${
                  isCorrectPick ? "border-emerald-500 bg-emerald-50 text-emerald-700" : ""
                } ${isWrongPick ? "border-rose-500 bg-rose-50 text-rose-700" : "border-purple-400"}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <p
          className={`mt-5 min-h-8 text-center text-2xl font-black ${
            feedback === "Try again!" ? "text-rose-500" : "text-emerald-500"
          }`}
          aria-live="polite"
        >
          {feedback}
        </p>
      </section>
    </main>
  );
}
