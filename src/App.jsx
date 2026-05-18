import { useEffect, useMemo, useState } from "react";
import { lessonsData } from "./data/lessonsData.js";
import CompletionPage from "./pages/CompletionPage.jsx";
import LessonIntro from "./pages/LessonIntro.jsx";
import LessonSelection from "./pages/LessonSelection.jsx";
import MultipleChoicePractice from "./pages/MultipleChoicePractice.jsx";
import WelcomePage from "./pages/WelcomePage.jsx";
import WritingPractice from "./pages/WritingPractice.jsx";
import {
  loadCompletedLessons,
  loadPlayerName,
  resetStoredProgress,
  saveCompletedLessons,
  savePlayerName,
} from "./utils/storage.js";

const pages = {
  welcome: "welcome",
  lessons: "lessons",
  intro: "intro",
  practice1: "practice1",
  practice2: "practice2",
  complete: "complete",
};

export default function App() {
  const [playerName, setPlayerName] = useState(loadPlayerName);
  const [completedLessons, setCompletedLessons] = useState(loadCompletedLessons);
  const [selectedLessonId, setSelectedLessonId] = useState(1);
  const [page, setPage] = useState(playerName ? pages.lessons : pages.welcome);

  const selectedLesson = useMemo(
    () => lessonsData.find((lesson) => lesson.id === selectedLessonId) || lessonsData[0],
    [selectedLessonId]
  );

  useEffect(() => {
    saveCompletedLessons(completedLessons);
  }, [completedLessons]);

  function handleStart(name) {
    setPlayerName(name);
    savePlayerName(name);
    setPage(pages.lessons);
  }

  function handleSelectLesson(lesson) {
    const locked = lesson.id > 1 && !completedLessons.includes(lesson.id - 1);
    if (locked) return;

    setSelectedLessonId(lesson.id);
    setPage(pages.intro);
  }

  function handleLessonFinished() {
    setCompletedLessons((current) => {
      if (current.includes(selectedLesson.id)) {
        return current;
      }
      return [...current, selectedLesson.id].sort((a, b) => a - b);
    });
    setPage(pages.complete);
  }

  function handleNextLesson() {
    const nextLesson = lessonsData.find((lesson) => lesson.id === selectedLesson.id + 1);
    if (nextLesson) {
      setSelectedLessonId(nextLesson.id);
      setPage(pages.intro);
    } else {
      setPage(pages.lessons);
    }
  }

  function handlePlayAgain() {
    setPage(pages.intro);
  }

  function handleReset() {
    resetStoredProgress();
    setPlayerName("");
    setCompletedLessons([]);
    setSelectedLessonId(1);
    setPage(pages.welcome);
  }

  return (
    <div className="app-shell">
      {page === pages.welcome && (
        <WelcomePage initialName={playerName} onStart={handleStart} />
      )}

      {page === pages.lessons && (
        <LessonSelection
          playerName={playerName}
          lessons={lessonsData}
          completedLessons={completedLessons}
          onSelectLesson={handleSelectLesson}
          onReset={handleReset}
        />
      )}

      {page === pages.intro && (
        <LessonIntro
          lesson={selectedLesson}
          onBack={() => setPage(pages.lessons)}
          onStart={() => setPage(pages.practice1)}
        />
      )}

      {page === pages.practice1 && (
        <MultipleChoicePractice
          lesson={selectedLesson}
          onHome={() => setPage(pages.lessons)}
          onComplete={() => setPage(pages.practice2)}
        />
      )}

      {page === pages.practice2 && (
        <WritingPractice
          lesson={selectedLesson}
          onHome={() => setPage(pages.lessons)}
          onComplete={handleLessonFinished}
        />
      )}

      {page === pages.complete && (
        <CompletionPage
          playerName={playerName}
          lesson={selectedLesson}
          isLastLesson={selectedLesson.id === lessonsData.length}
          onHome={() => setPage(pages.lessons)}
          onNextLesson={handleNextLesson}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </div>
  );
}
