import { Home, Send } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

function makeHint(answer) {
  return `${answer[0]}${"_".repeat(Math.max(answer.length - 1, 1))}`;
}

function normalizeAnswer(value) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export default function WritingPractice({ lesson, onHome, onComplete }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const questions = lesson.practice2;
  const question = questions[questionIndex];

  function handleSubmit(event) {
    event.preventDefault();
    const isCorrect = normalizeAnswer(answer) === normalizeAnswer(question.answer);

    if (isCorrect) {
      setFeedback("Excellent!");
      window.setTimeout(() => {
        const nextIndex = questionIndex + 1;
        setAnswer("");
        setFeedback("");
        if (nextIndex === questions.length) {
          onComplete();
        } else {
          setQuestionIndex(nextIndex);
        }
      }, 650);
    } else {
      setFeedback("Almost! Try again!");
    }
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
            Practice 2
          </span>
        </div>

        <ProgressBar
          current={questionIndex + 1}
          total={questions.length}
          label="Write the word"
        />

        <div className="mt-8 text-center">
          <div className={`mx-auto grid size-48 place-items-center rounded-[2rem] bg-gradient-to-br ${lesson.color} text-8xl shadow-lg sm:size-56 sm:text-9xl`}>
            {question.visual}
          </div>
          <h1 className="mt-6 text-3xl font-black text-slate-900 sm:text-4xl">
            Write the word
          </h1>
          <p className="mt-3 text-3xl font-black tracking-[0.18em] text-indigo-600">
            {makeHint(question.answer)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-xl">
          <input
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Type here"
            autoFocus
            className="min-h-16 w-full rounded-3xl border-2 border-indigo-100 bg-white px-5 text-center text-2xl font-black text-slate-800 outline-none transition placeholder:text-slate-300 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          <Button type="submit" disabled={!answer.trim()} className="mt-4 w-full">
            <Send className="size-5" />
            Check
          </Button>
        </form>

        <p
          className={`mt-5 min-h-8 text-center text-2xl font-black ${
            feedback === "Almost! Try again!" ? "text-rose-500" : "text-emerald-500"
          }`}
          aria-live="polite"
        >
          {feedback}
        </p>
      </section>
    </main>
  );
}
