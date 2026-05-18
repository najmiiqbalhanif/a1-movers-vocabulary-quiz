import { Home } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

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
        <section className="w-full rounded-[2.5rem] bg-white p-8 text-center shadow-soft">
          <div className="mx-auto grid size-36 place-items-center rounded-[2rem] bg-amber-100 text-7xl">
            ⭐
          </div>
          <h1 className="mt-6 text-5xl font-black text-slate-900">Well done!</h1>
          <p className="mt-3 text-xl font-bold text-slate-600">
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
    <main className="mx-auto flex min-h-screen w-full max-w-4xl items-center px-5 py-8">
      <section className="w-full rounded-[2.5rem] bg-white/85 p-5 shadow-soft ring-1 ring-white sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Button variant="secondary" onClick={onHome}>
            <Home className="size-5" />
            Home
          </Button>
          <span className={`rounded-full px-4 py-2 text-sm font-black ${lesson.accent}`}>
            Practice 1
          </span>
        </div>

        <ProgressBar
          current={questionIndex + 1}
          total={questions.length}
          label="Choose the word"
        />

        <div className="mt-8 text-center">
          <div className={`mx-auto grid size-48 place-items-center rounded-[2rem] bg-gradient-to-br ${lesson.color} text-8xl shadow-lg sm:size-56 sm:text-9xl`}>
            {question.visual}
          </div>
          <h1 className="mt-6 text-3xl font-black text-slate-900 sm:text-4xl">
            What is it?
          </h1>
        </div>

        <div className="choice-grid mt-8 grid gap-3">
          {question.options.map((option) => {
            const isCorrectPick = selectedAnswer === option && option === question.answer;
            const isWrongPick = selectedAnswer === option && option !== question.answer;

            return (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`min-h-16 rounded-3xl border-2 bg-white px-4 text-lg font-black text-slate-700 shadow-md transition hover:-translate-y-0.5 hover:border-indigo-300 ${
                  isCorrectPick ? "border-emerald-400 bg-emerald-50 text-emerald-700" : ""
                } ${isWrongPick ? "border-rose-400 bg-rose-50 text-rose-700" : "border-slate-100"}`}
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
