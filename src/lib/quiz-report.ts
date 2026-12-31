type QuizQuestion = { id: number; answer: number; choices: readonly string[] };

/** Use only known question slots; stale or malformed saved choices are unanswered. */
export function buildQuizReport(questions: readonly QuizQuestion[], answers: ReadonlyArray<number | null>, questionIds?: readonly number[]) {
  const ids=new Set<number>();
  for(const question of questions) {
    if (!Number.isSafeInteger(question.id) || ids.has(question.id) || !question.choices.length || !Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.choices.length) throw new RangeError("Use unique question IDs and valid answer keys.");
    ids.add(question.id);
  }
  if (questionIds && (new Set(questionIds).size !== questionIds.length || questionIds.some(id=>!ids.has(id)))) throw new RangeError("Export scope must contain unique known question IDs.");
  const selected = questionIds ? new Set(questionIds) : null;
  let correct = 0;
  let answered = 0;
  const results: {questionId:number; selectedChoice:number|null; status:'correct'|'incorrect'|'unanswered'}[] = [];
  for (const [index, question] of questions.entries()) {
    if (selected && !selected.has(question.id)) continue;
    const value = answers[index];
    const choice = Number.isInteger(value) && value !== null && value >= 0 && value < question.choices.length ? value : null;
    const status = choice === null ? 'unanswered' : choice === question.answer ? 'correct' : 'incorrect';
    if (status !== 'unanswered') answered++;
    if (status === 'correct') correct++;
    results.push({ questionId: question.id, selectedChoice: choice, status });
  }
  return { schemaVersion: 1, summary: {correct, answered, total:results.length, unanswered:results.length-answered,percentage:results.length ? Math.round(correct/results.length*100) : 0}, results };
}

export function downloadQuizReport(questions: readonly QuizQuestion[], answers: ReadonlyArray<number | null>, format: "json" | "csv" = "json", questionIds?: readonly number[]) {
  const url = URL.createObjectURL(new Blob([format === 'csv' ? quizReportCsv(questions,answers,questionIds) : JSON.stringify(buildQuizReport(questions, answers,questionIds), null, 2) + '\n'], {type:format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json'}));
  const link = document.createElement('a');
  link.href = url; link.download = `physics-review.${format}`;
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function quizReportCsv(questions: readonly QuizQuestion[], answers: ReadonlyArray<number|null>, questionIds?: readonly number[]): string {
  const report=buildQuizReport(questions,answers,questionIds);
  const rows: (string|number)[][]=[['Question ID','Selected choice (zero-based)','Status']];
  for(const result of report.results) rows.push([result.questionId,result.selectedChoice ?? '',result.status]);
  return rows.map(row=>row.map(value=>'"'+String(value).replace(/"/g,'""')+'"').join(',')).join('\r\n')+'\r\n';
}

export function selectQuizAnswer(answers: ReadonlyArray<number|null>, slot:number, choice:number, total:number, choices:number): Array<number|null> {
  if (![slot,choice,total,choices].every(Number.isSafeInteger) || slot < 0 || slot >= total || choice < 0 || choice >= choices) return answers.slice();
  const next=Array.from({length:total},(_,index)=>answers[index] ?? null);
  next[slot]=choice;return next;
}

export type ReviewFilter = "all" | "wrong" | "right" | "unanswered" | "incorrect";

export function reviewQuestionIds(questions: readonly QuizQuestion[], answers: ReadonlyArray<number|null>, filter: ReviewFilter): number[] {
  return buildQuizReport(questions, answers).results
    .filter((result) =>
      filter === "all"
        ? true
        : filter === "unanswered"
          ? result.status === "unanswered"
          : filter === "incorrect"
            ? result.status === "incorrect"
            : filter === "right"
              ? result.status === "correct"
              : result.status !== "correct",
    )
    .map((result) => result.questionId);
}

export function clearQuizAnswer(answers: ReadonlyArray<number|null>, slot: number): Array<number|null> {
  const next=answers.slice();
  if (Number.isSafeInteger(slot) && slot>=0 && slot<next.length) next[slot]=null;
  return next;
}

/** Return known question IDs for review, unanswered first, then incorrect; never answer keys. */
export function quizReviewPlan(questions:readonly QuizQuestion[],answers:ReadonlyArray<number|null>,limit=20):number[] {
  if(!Number.isSafeInteger(limit)||limit<0)throw new RangeError('Use a nonnegative integer review limit.');
  const results=buildQuizReport(questions,answers).results;
  return [...results.filter(row=>row.status==='unanswered'),...results.filter(row=>row.status==='incorrect')].slice(0,limit).map(row=>row.questionId);
}

/** Distinguish whole-bank score from accuracy among answered questions. */
export function quizReviewStatistics(questions:readonly QuizQuestion[],answers:ReadonlyArray<number|null>,questionIds?:readonly number[]) {
  const summary=buildQuizReport(questions,answers,questionIds).summary;
  return {...summary,incorrect:summary.answered-summary.correct,answeredAccuracy:summary.answered?Math.round(summary.correct/summary.answered*10000)/100:null};
}
