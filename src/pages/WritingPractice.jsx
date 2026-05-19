import { Home, Send } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button.jsx";
import MascotImage from "../components/MascotImage.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import WorkbookTitle from "../components/WorkbookTitle.jsx";

function makeHint(answer) {
  return `${answer[0].toUpperCase()}${"_".repeat(Math.max(answer.length - 1, 1))}`;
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
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 pb-36 pt-8">
      <section className="w-full flex-1 bg-white p-2 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Button variant="secondary" onClick={onHome}>
            <Home className="size-5" />
            Home
          </Button>
          <span className="rounded-full border-[3px] border-black bg-white px-4 py-2 text-sm font-black text-purple-700 shadow-[4px_4px_0_#111]">
            Practice 2
          </span>
        </div>

        <WorkbookTitle as="h1" className="text-5xl sm:text-7xl">Write the word</WorkbookTitle>
        <div className="workbook-divider my-6" />

        <ProgressBar
          current={questionIndex + 1}
          total={questions.length}
          label="Write the word"
        />

        <div className="mt-8 text-center">
          <div className={`mx-auto grid size-60 place-items-center rounded-[2rem] border-[4px] border-black bg-gradient-to-br ${lesson.color} text-9xl shadow-[8px_8px_0_#111] sm:size-72`}>
            {question.visual}
          </div>
          <p className="mt-8 text-4xl font-black text-purple-600 sm:text-5xl">
            {makeHint(question.answer)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-xl">
          <input
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Type here"
            autoFocus
            className="answer-field min-h-16 w-full bg-purple-50 px-5 text-center text-3xl font-black text-slate-950 outline-none transition placeholder:text-slate-300 focus:bg-white"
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
      <MascotImage type="peeking" className="absolute bottom-0 left-0 z-20 w-44 sm:w-64" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 flex min-h-28 items-center justify-center bg-[#0874b8] px-6 text-center text-3xl font-black text-white sm:text-5xl">
        <span>
          <strong>Practice 2:</strong> Write the word under the picture!
        </span>
      </div>
    </main>
  );
}
