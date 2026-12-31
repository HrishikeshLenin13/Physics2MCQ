import { downloadQuizReport, reviewQuestionIds, buildQuizReport } from "../../lib/quiz-report";
import { useEffect, useMemo, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Moon,
  RotateCcw,
  Sun,
  X,
} from "lucide-react";
import { QUESTIONS, LETTERS, TOTAL } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { QuestionDiagram } from "@/components/quiz/diagrams";
import { scoreOf, useQuiz } from "@/store/quiz";
import { useTheme } from "@/store/theme";
import { cn } from "@/lib/utils";

export function QuizApp() {
  const theme = useTheme((s) => s.theme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const phase = useQuiz((s) => s.phase);
  if (phase === "start") return <StartScreen />;
  if (phase === "results") return <ResultsScreen />;
  if (phase === "review") return <ReviewScreen />;
  return <QuizScreen />;
}

function ThemeToggle() {
  const theme = useTheme((s) => s.theme);
  const toggle = useTheme((s) => s.toggle);
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex h-11 min-h-11 items-center gap-2 rounded-md border border-border bg-elevated px-3 text-sm text-fg transition-colors duration-150 hover:bg-surface"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {dark ? <Sun className="size-4" strokeWidth={1.75} /> : <Moon className="size-4" strokeWidth={1.75} />}
      <span className="hidden sm:inline">{dark ? "Light" : "Dark"}</span>
    </button>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 py-5 sm:px-6 sm:py-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">
            AP Physics 2
          </p>
          <ThemeToggle />
        </div>
        {children}
      </div>
    </div>
  );
}

function StartScreen() {
  const start = useQuiz((s) => s.start);
  return (
    <Shell>
      <div className="flex flex-1 flex-col justify-center gap-8">
        <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase">
          Unit 06.14
        </p>
        <div className="space-y-3">
          <h1 className="font-display text-4xl leading-tight text-fg sm:text-5xl">
            Waves, Sound, and Physical Optics
          </h1>
          <p className="max-w-lg text-base text-muted">
            Sixty multiple-choice questions in original order. Choose an answer,
            then continue. After the last question you can review every item and
            retest as many times as you want.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <span className="rounded-md border border-border bg-surface px-3 py-1.5">
            {TOTAL} questions
          </span>
          <span className="rounded-md border border-border bg-surface px-3 py-1.5">
            Review + retest
          </span>
        </div>
        <div>
          <Button size="lg" onClick={() => start(false)} className="min-w-44">
            Start quiz
            <ArrowRight className="size-4" strokeWidth={1.75} />
          </Button>
        </div>
      </div>
    </Shell>
  );
}

function OptionButton({
  index,
  label,
  selected,
  onSelect,
}: {
  index: number;
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex min-h-12 items-start gap-3 rounded-md border px-3.5 py-3 text-left text-sm leading-snug transition-colors duration-150",
        selected
          ? "border-fg bg-fg text-bg"
          : "border-border bg-elevated text-fg hover:border-fg/40",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-sm text-xs font-semibold",
          selected ? "bg-bg/15 text-bg" : "bg-surface text-muted",
        )}
      >
        {LETTERS[index]}
      </span>
      <span className="pt-0.5">{label}</span>
    </button>
  );
}

function QuizScreen() {
  const index = useQuiz((s) => s.index);
  const activeIds = useQuiz((s) => s.activeIds);
  const answers = useQuiz((s) => s.answers);
  const select = useQuiz((s) => s.select);
  const clearAnswer = useQuiz((s) => s.clearAnswer);
  const next = useQuiz((s) => s.next);
  const prev = useQuiz((s) => s.prev);

  const qid = activeIds[index];
  const question = QUESTIONS[qid - 1];
  const chosen = answers[qid - 1];
  const last = index === activeIds.length - 1;
  const progress = ((index + (chosen !== null ? 1 : 0)) / activeIds.length) * 100;

  return (
    <Shell>
      <header className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">
          Question {index + 1} of {activeIds.length}
        </p>
        <p className="tabular-nums text-xs text-subtle">#{question.id}</p>
      </header>
      <div className="mb-6 h-px overflow-hidden bg-border">
        <div
          className="h-full bg-fg transition-all duration-200"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="flex flex-col gap-5">
        {question.diagram ? <QuestionDiagram id={question.diagram} /> : null}
        <h2 className="font-display text-xl leading-snug text-fg sm:text-2xl">
          {question.prompt}
        </h2>
        <div className="grid grid-cols-1 gap-2.5">
          {question.choices.map((choice, i) => (
            <OptionButton
              key={i}
              index={i}
              label={choice}
              selected={chosen === i}
              onSelect={() => select(i)}
            />
          ))}
        </div>
      </div>
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" onClick={prev} disabled={index === 0}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <Button variant="ghost" onClick={clearAnswer} disabled={chosen === null}>Clear answer</Button>
        {chosen === null ? <Button variant="secondary" onClick={next}>Skip question</Button> : null}
        <Button onClick={next} disabled={chosen === null}>
          {last ? "See score" : "Next"}
          <ArrowRight className="size-4" />
        </Button>
      </footer>
    </Shell>
  );
}

function ResultsScreen() {
  const answers = useQuiz((s) => s.answers);
  const start = useQuiz((s) => s.start);
  const openReview = useQuiz((s) => s.openReview);
  const reset = useQuiz((s) => s.reset);
  const { correct, answered, total, unanswered, answeredAccuracy } = scoreOf(answers);
  const missed = total - correct;
  const pct = Math.round((correct / total) * 100);

  return (
    <Shell>
      <div className="flex flex-1 flex-col justify-center gap-8">
        <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase">
          Results
        </p>
        <div>
          <p className="font-display text-6xl leading-none tabular-nums text-fg">
            {correct}
            <span className="text-3xl text-muted">/{total}</span>
          </p>
          <p className="mt-3 text-lg text-muted">{pct}% correct</p>
          {unanswered > 0 && answeredAccuracy !== null ? (
            <p className="mt-1 text-sm text-muted">
              {answeredAccuracy}% accuracy on {answered} answered questions
            </p>
          ) : null}
        </div>
        <div className="grid max-w-lg grid-cols-3 gap-3">
          <div className="rounded-lg border border-border bg-surface px-4 py-3">
            <p className="text-xs text-muted">Right</p>
            <p className="mt-1 font-display text-2xl tabular-nums text-correct">{correct}</p>
          </div>
          <div className="rounded-lg border border-border bg-surface px-4 py-3">
            <p className="text-xs text-muted">Wrong</p>
            <p className="mt-1 font-display text-2xl tabular-nums text-wrong">{answered-correct}</p>
          </div>
          <div className="rounded-lg border border-border bg-surface px-4 py-3">
            <p className="text-xs text-muted">Unanswered</p>
            <p className="mt-1 font-display text-2xl tabular-nums">{total-answered}</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" variant="secondary" onClick={() => downloadQuizReport(QUESTIONS, answers)}>
            Download review
          </Button>
          <Button size="lg" variant="secondary" onClick={() => downloadQuizReport(QUESTIONS, answers, "csv")}>Download CSV</Button>
          <Button size="lg" onClick={openReview}>
            Review answers
          </Button>
          <Button size="lg" variant="secondary" onClick={() => start(false)}>
            <RotateCcw className="size-4" />
            Retake all
          </Button>
          {missed > 0 ? (
            <Button size="lg" variant="secondary" onClick={() => start(true)}>
              Retake missed ({missed})
            </Button>
          ) : null}
        </div>
        <button type="button" className="self-start text-sm text-muted hover:text-fg" onClick={reset}>
          Back to start
        </button>
      </div>
    </Shell>
  );
}

function ReviewScreen() {
  const answers = useQuiz((s) => s.answers);
  const filter = useQuiz((s) => s.filter);
  const reviewIndex = useQuiz((s) => s.reviewIndex);
  const setFilter = useQuiz((s) => s.setFilter);
  const setReviewIndex = useQuiz((s) => s.setReviewIndex);
  const start = useQuiz((s) => s.start);
  const finish = useQuiz((s) => s.finish);

  const items = useMemo(() => {
    const ids = new Set(reviewQuestionIds(QUESTIONS,answers,filter));
    return QUESTIONS.filter(question=>ids.has(question.id));
  }, [answers, filter]);

  const current = items[reviewIndex] ?? items[0];
  const { correct } = scoreOf(answers);

  if (!current) {
    return (
      <Shell>
        <p className="text-muted">Nothing in this filter.</p>
        <Button className="mt-4" variant="secondary" onClick={() => setFilter("all")}>
          Show all
        </Button>
      </Shell>
    );
  }

  const chosen = answers[current.id - 1];
  const currentStatus = buildQuizReport(QUESTIONS,answers).results.find(result=>result.questionId===current.id)!.status;
  const isCorrect = currentStatus === "correct";

  return (
    <Shell>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">
          Review · {correct}/{TOTAL}
        </p>
        <div className="flex flex-wrap gap-1 rounded-md border border-border bg-surface p-1">
          {(["all", "wrong", "incorrect", "right", "unanswered"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-sm px-3 py-1.5 text-xs capitalize",
                filter === f ? "bg-elevated text-fg" : "text-muted hover:text-fg",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </header>
      <Button className="mb-4 self-start" variant="secondary" onClick={()=>downloadQuizReport(QUESTIONS,answers,"csv",items.map(item=>item.id))}>Download filtered CSV</Button>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {QUESTIONS.map((q, i) => {
          const ok = answers[i] === q.answer;
          const active = current.id === q.id;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setFilter("all");
                setReviewIndex(i);
              }}
              className={cn(
                "flex size-8 items-center justify-center rounded-sm text-xs tabular-nums",
                ok ? "bg-correct-dim text-correct" : "bg-wrong-dim text-wrong",
                active && "ring-2 ring-fg",
              )}
              aria-label={`Question ${q.id}, ${ok ? "correct" : answers[i] === null || answers[i] === undefined ? "unanswered" : "incorrect"}`}
            >
              {q.id}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 text-sm">
        {isCorrect ? (
          <span className="inline-flex items-center gap-1 text-correct">
            <Check className="size-4" /> Correct
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-wrong">
            <X className="size-4" /> {currentStatus === "unanswered" ? "Unanswered" : "Incorrect"}
          </span>
        )}
        <span className="text-muted">Question {current.id}</span>
      </div>

      {current.diagram ? (
        <div className="mt-4">
          <QuestionDiagram id={current.diagram} />
        </div>
      ) : null}

      <h2 className="mt-4 font-display text-xl leading-snug">{current.prompt}</h2>

      <div className="mt-4 grid grid-cols-1 gap-2.5">
        {current.choices.map((choice, i) => {
          const isAns = i === current.answer;
          const isPick = i === chosen;
          return (
            <div
              key={i}
              className={cn(
                "flex min-h-12 items-start gap-3 rounded-md border px-3.5 py-3 text-sm",
                isAns && "border-correct bg-correct-dim text-fg",
                isPick && !isAns && "border-wrong bg-wrong-dim text-fg",
                !isAns && !isPick && "border-border bg-elevated text-fg",
              )}
            >
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-sm bg-bg/40 text-xs font-semibold">
                {LETTERS[i]}
              </span>
              <span className="flex-1 pt-0.5">{choice}</span>
              {isAns ? <Check className="mt-1 size-4 shrink-0 text-correct" /> : null}
              {isPick && !isAns ? <X className="mt-1 size-4 shrink-0 text-wrong" /> : null}
            </div>
          );
        })}
      </div>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            onClick={() => setReviewIndex(Math.max(0, items.indexOf(current) - 1))}
            disabled={items.indexOf(current) <= 0}
          >
            <ArrowLeft className="size-4" />
            Prev
          </Button>
          <Button
            variant="ghost"
            onClick={() =>
              setReviewIndex(Math.min(items.length - 1, items.indexOf(current) + 1))
            }
            disabled={items.indexOf(current) >= items.length - 1}
          >
            Next
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={finish}>
            Score
          </Button>
          <Button onClick={() => start(false)}>
            <RotateCcw className="size-4" />
            Retake
          </Button>
        </div>
      </footer>
    </Shell>
  );
}
