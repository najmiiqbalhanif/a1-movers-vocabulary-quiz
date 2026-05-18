import { useState } from "react";
import Button from "../components/Button.jsx";
import WorkbookTitle from "../components/WorkbookTitle.jsx";

export default function WelcomePage({ initialName, onStart }) {
  const [name, setName] = useState(initialName || "");
  const trimmedName = name.trim();

  function handleSubmit(event) {
    event.preventDefault();

    if (trimmedName) {
      onStart(trimmedName);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Right-side children illustration */}
      <img
        src="/assets/characters/children-side.png"
        alt="Children peeking from the side"
        className="pointer-events-none absolute right-0 top-1/2 z-0 hidden h-[38rem] w-auto -translate-y-1/2 translate-x-[8%] select-none object-contain md:block lg:h-[44rem] xl:h-[50rem]"
      />

      {/* Main content */}
      <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-8">
        <section className="w-full max-w-5xl">
          <div className="max-w-4xl text-left">
            <WorkbookTitle className="text-7xl sm:text-8xl lg:text-9xl">
              Hello
            </WorkbookTitle>

            <div className="workbook-divider mt-5 max-w-3xl" />

            <p className="mt-8 max-w-4xl text-3xl font-black leading-tight text-purple-600 sm:text-4xl">
              This is A1 Movers vocabulary practice
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-10 max-w-3xl rounded-[2rem] border-[3px] border-black bg-white p-5 shadow-[7px_7px_0_#111] sm:p-7"
            >
              <label
                className="block text-2xl font-black text-slate-950"
                htmlFor="playerName"
              >
                What is your name?
              </label>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  id="playerName"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Type your name"
                  className="answer-field min-h-16 flex-1 bg-purple-50 px-5 text-2xl font-black text-slate-950 outline-none transition placeholder:text-slate-400 focus:bg-white"
                />

                <Button type="submit" disabled={!trimmedName}>
                  Start Game
                </Button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}