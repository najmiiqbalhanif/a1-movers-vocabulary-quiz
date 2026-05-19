import { ArrowLeft, Gamepad2 } from "lucide-react";
import Button from "../components/Button.jsx";
import VocabularyLabel from "../components/VocabularyLabel.jsx";
import WorkbookTitle from "../components/WorkbookTitle.jsx";

export default function LessonIntro({ lesson, onBack, onStart }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 py-8">
      <section className="w-full bg-white p-2 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Button variant="secondary" onClick={onBack}>
            <ArrowLeft className="size-5" />
            Home
          </Button>
          <span className="rounded-full border-[3px] border-black bg-white px-4 py-2 text-base font-black text-purple-700 shadow-[4px_4px_0_#111]">
            Lesson {lesson.id}
          </span>
        </div>

        <div className="mb-5">
          <WorkbookTitle className="text-5xl sm:text-7xl lg:text-8xl">{lesson.title}</WorkbookTitle>
          <div className="workbook-divider mt-5" />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="overflow-hidden rounded-[2rem] border-[4px] border-black bg-purple-50 shadow-[8px_8px_0_#111]">
            {lesson.sceneImage ? (
              <img src={lesson.sceneImage} alt="" className="h-full min-h-[24rem] w-full object-cover" />
            ) : (
              <div className={`grid min-h-[24rem] place-items-center bg-gradient-to-br ${lesson.color} text-9xl`}>
                {lesson.illustration}
              </div>
            )}
          </div>

          <div>
            <p className="text-3xl font-black leading-tight text-slate-950">
              {lesson.vocabularyHeading || lesson.subtitle}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {lesson.vocabulary.map((item) => (
                <VocabularyLabel key={item.word} visual={item.visual} word={item.word} />
              ))}
            </div>
            <Button onClick={onStart} className="mt-8 w-full sm:w-auto">
              <Gamepad2 className="size-5" />
              Let's Play!
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
