import { Sparkles } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button.jsx";

export default function WelcomePage({ initialName, onStart }) {
  const [name, setName] = useState(initialName);
  const trimmedName = name.trim();

  function handleSubmit(event) {
    event.preventDefault();
    if (trimmedName) {
      onStart(trimmedName);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-5 py-8">
      <section className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-indigo-700 shadow-md">
            <Sparkles className="size-5" />
            Cambridge A1 Movers practice
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-tight text-slate-900 sm:text-6xl lg:text-7xl">
            A1 Movers Vocabulary Quiz
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-bold leading-relaxed text-slate-600">
            Learn happy words with pictures, choices, typing practice, stars, and bright little wins.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-[2rem] bg-white p-5 shadow-soft ring-1 ring-indigo-50 sm:p-6"
          >
            <label className="block text-lg font-black text-slate-800" htmlFor="playerName">
              What is your name?
            </label>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                id="playerName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Type your name"
                className="min-h-14 flex-1 rounded-2xl border-2 border-indigo-100 bg-indigo-50/60 px-5 text-lg font-extrabold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
              <Button type="submit" disabled={!trimmedName}>
                Start Game
              </Button>
            </div>
          </form>
        </div>
        <div className="grid gap-4 rounded-[2.5rem] bg-white/70 p-5 shadow-soft ring-1 ring-white backdrop-blur">
          <div className="grid min-h-72 place-items-center rounded-[2rem] bg-gradient-to-br from-amber-200 via-pink-200 to-sky-200 text-8xl sm:text-9xl">
            🐼🌈🏫
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["🧸", "☀️", "📖"].map((item) => (
              <div
                key={item}
                className="grid aspect-square place-items-center rounded-3xl bg-white text-5xl shadow-md"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
