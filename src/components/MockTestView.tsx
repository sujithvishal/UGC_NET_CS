import React, { useState, useEffect, useMemo } from 'react';
import { Clock, Flag, CheckCircle2, XCircle, RotateCcw, ArrowLeft } from 'lucide-react';
import { Subject, QuizQuestion, MockTestResult } from '../types/curriculum';

interface MockTestViewProps {
  subject: Subject;
  initialScope: string; // 'full-unit' or sectionId
  mockHistory: MockTestResult[];
  onSaveResult: (result: MockTestResult) => void;
  onExitToTutorial: () => void;
}

type ExamPhase = 'setup' | 'running' | 'review';

export const MockTestView: React.FC<MockTestViewProps> = ({
  subject,
  initialScope,
  mockHistory,
  onSaveResult,
  onExitToTutorial,
}) => {
  const [selectedScope, setSelectedScope] = useState<string>(initialScope);
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [latestResult, setLatestResult] = useState<MockTestResult | null>(null);

  useEffect(() => {
    setSelectedScope(initialScope);
    setPhase('setup');
  }, [subject.id, initialScope]);

  const scopePool = useMemo(() => {
    if (selectedScope === 'full-unit') {
      const all = subject.sections.flatMap((s) => s.topics.flatMap((t) => t.quiz));
      return {
        title: `${subject.shortTitle} — Full Unit Mock Test`,
        questions: all.slice(0, 35),
      };
    }
    const sec = subject.sections.find((s) => s.id === selectedScope) ?? subject.sections[0];
    const secQuestions = sec.topics.flatMap((t) => t.quiz);
    return {
      title: `Section ${sec.number}: ${sec.shortTitle} Mock Test`,
      questions: secQuestions,
    };
  }, [subject, selectedScope]);

  // Timer tick
  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const startExam = () => {
    const qList = [...scopePool.questions];
    // Deterministic shuffle so test feels fresh
    for (let i = qList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [qList[i], qList[j]] = [qList[j], qList[i]];
    }
    const durationSecs = Math.max(300, qList.length * 75); // 75s per UGC NET question
    setQuestions(qList);
    setCurrentIdx(0);
    setAnswers({});
    setMarkedReview({});
    setVisited(qList[0] ? { [qList[0].id]: true } : {});
    setSecondsLeft(durationSecs);
    setTotalDuration(durationSecs);
    setLatestResult(null);
    setPhase('running');
  };

  const finishExam = () => {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    questions.forEach((q) => {
      const picked = answers[q.id];
      if (picked === undefined) {
        unanswered++;
      } else if (picked === q.correctIndex) {
        correct++;
      } else {
        incorrect++;
      }
    });
    const result: MockTestResult = {
      id: `mock-${Date.now()}`,
      subjectId: subject.id,
      sectionId: selectedScope,
      title: scopePool.title,
      dateIso: new Date().toISOString(),
      totalQuestions: questions.length,
      correctCount: correct,
      incorrectCount: incorrect,
      unansweredCount: unanswered,
      score: correct * 2, // UGC NET Paper II: +2 marks, no negative marking
      maxScore: questions.length * 2,
      timeTakenSeconds: Math.max(1, totalDuration - secondsLeft),
    };
    setLatestResult(result);
    onSaveResult(result);
    setPhase('review');
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const subjectHistory = mockHistory.filter((h) => h.subjectId === subject.id);

  if (phase === 'setup') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-blue-700">{subject.code} · Timed Assessment</div>
              <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                UGC NET Mock Test Center
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Follows official NTA Paper-II marking (+2 marks per correct answer, zero negative marking).
              </p>
            </div>
            <button
              type="button"
              onClick={onExitToTutorial}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Tutorial
            </button>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700">Choose Test Scope</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedScope('full-unit')}
                className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  selectedScope === 'full-unit'
                    ? 'border-blue-600 bg-blue-50/70 text-blue-950'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-bold">Full Subject Mock Test</div>
                <div className="text-xs text-slate-500 mt-1 tabular-nums">
                  Up to 35 mixed questions · All sections
                </div>
              </button>

              {subject.sections.map((sec) => {
                const qCount = sec.topics.reduce((a, t) => a + t.quiz.length, 0);
                const active = selectedScope === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedScope(sec.id)}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold">
                      Sec {sec.number}. {sec.shortTitle}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 tabular-nums">
                      {qCount} questions · {sec.topics.length} subtopics
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-600 tabular-nums space-x-3">
              <span><strong>{scopePool.questions.length}</strong> Questions</span>
              <span aria-hidden="true">·</span>
              <span><strong>{scopePool.questions.length * 2}</strong> Max Marks</span>
              <span aria-hidden="true">·</span>
              <span><strong>{Math.ceil(Math.max(300, scopePool.questions.length * 75) / 60)}</strong> Minutes</span>
            </div>
            <button
              type="button"
              onClick={startExam}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Start Timed Mock Test
            </button>
          </div>
        </div>

        {/* Attempt History */}
        {subjectHistory.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900">Recent Mock Attempts</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs tabular-nums">
                <thead className="text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-2 text-left font-medium">Test Scope</th>
                    <th className="py-2 text-center font-medium">Score</th>
                    <th className="py-2 text-center font-medium">Accuracy</th>
                    <th className="py-2 text-right font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subjectHistory.slice(0, 8).map((attempt) => {
                    const pct = Math.round((attempt.score / attempt.maxScore) * 100);
                    return (
                      <tr key={attempt.id}>
                        <td className="py-2.5 text-slate-900 font-medium">{attempt.title}</td>
                        <td className="py-2.5 text-center font-mono font-semibold text-blue-700">
                          {attempt.score}/{attempt.maxScore}
                        </td>
                        <td className="py-2.5 text-center font-mono text-slate-700">{pct}%</td>
                        <td className="py-2.5 text-right font-mono text-slate-500">
                          {formatTime(attempt.timeTakenSeconds)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'running' && questions.length > 0) {
    const q = questions[currentIdx];
    const picked = answers[q.id];
    const isMarked = Boolean(markedReview[q.id]);

    const goToQuestion = (idx: number) => {
      setCurrentIdx(idx);
      const target = questions[idx];
      if (target) setVisited((prev) => ({ ...prev, [target.id]: true }));
    };

    return (
      <div className="space-y-4">
        {/* Exam Top Status Strip */}
        <div className="bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-500">{scopePool.title}</div>
            <div className="font-mono text-sm font-bold text-slate-900 tabular-nums">
              Question {currentIdx + 1} / {questions.length}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums px-3 py-1.5 rounded-lg border ${
                secondsLeft < 60
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTime(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={finishExam}
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              Submit Test
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-5 items-start">
          {/* Active Question Panel */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{q.difficulty} · +2 Marks</span>
              <button
                type="button"
                onClick={() =>
                  setMarkedReview((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-medium cursor-pointer transition-colors ${
                  isMarked
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {isMarked ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <p className="text-base font-medium text-slate-900 leading-relaxed">{q.question}</p>

            <div className="space-y-2.5">
              {q.options.map((opt, optIdx) => {
                const isSel = picked === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                    className={`w-full px-4 py-3 rounded-lg border text-left text-sm flex items-baseline gap-3 transition-colors cursor-pointer ${
                      isSel
                        ? 'border-blue-600 bg-blue-50 text-blue-950 font-medium'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  const next = { ...answers };
                  delete next[q.id];
                  setAnswers(next);
                }}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Clear Response
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => goToQuestion(currentIdx - 1)}
                  className="px-3.5 py-2 text-xs font-medium border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    currentIdx < questions.length - 1 ? goToQuestion(currentIdx + 1) : finishExam()
                  }
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                >
                  {currentIdx < questions.length - 1 ? 'Save & Next' : 'Finish & Grade'}
                </button>
              </div>
            </div>
          </div>

          {/* NTA Question Palette */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="text-xs font-bold text-slate-900">Question Palette</div>
            <div className="grid grid-cols-5 gap-2 tabular-nums">
              {questions.map((item, idx) => {
                const isAns = answers[item.id] !== undefined;
                const isRev = Boolean(markedReview[item.id]);
                const isVis = Boolean(visited[item.id]);
                const isCur = idx === currentIdx;

                let cls = 'bg-slate-100 text-slate-600 border-slate-200'; // Not visited
                if (isRev) cls = 'bg-amber-100 text-amber-900 border-amber-300';
                else if (isAns) cls = 'bg-emerald-600 text-white border-emerald-600';
                else if (isVis) cls = 'bg-rose-50 text-rose-800 border-rose-200';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`h-9 rounded-md border font-mono text-xs font-semibold transition-all cursor-pointer ${cls} ${
                      isCur ? 'ring-2 ring-blue-600 ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-600 inline-block" /> Answered
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-amber-100 border border-amber-300 inline-block" /> Marked for Review
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-rose-50 border border-rose-200 inline-block" /> Visited, Unanswered
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-100 border border-slate-200 inline-block" /> Not Visited
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Review Phase
  return (
    <div className="space-y-6">
      {latestResult && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-blue-700">Scorecard & Solutions</div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                {latestResult.title}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                New Mock Test
              </button>
              <button
                type="button"
                onClick={onExitToTutorial}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 cursor-pointer"
              >
                Return to Tutorial
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Total Marks</div>
              <div className="font-mono text-2xl font-bold text-blue-700 mt-1">
                {latestResult.score}/{latestResult.maxScore}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-emerald-50/60 border border-emerald-200">
              <div className="text-xs text-emerald-800">Correct</div>
              <div className="font-mono text-2xl font-bold text-emerald-700 mt-1">
                {latestResult.correctCount}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-rose-50/60 border border-rose-200">
              <div className="text-xs text-rose-800">Incorrect</div>
              <div className="font-mono text-2xl font-bold text-rose-700 mt-1">
                {latestResult.incorrectCount}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Time Taken</div>
              <div className="font-mono text-2xl font-bold text-slate-900 mt-1">
                {formatTime(latestResult.timeTakenSeconds)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Solutions */}
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isRight = picked === q.correctIndex;
          return (
            <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-slate-700">Question {idx + 1}</span>
                {picked === undefined ? (
                  <span className="text-slate-500 font-medium">Unanswered</span>
                ) : isRight ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-4 h-4" /> +2 Marks
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
                    <XCircle className="w-4 h-4" /> 0 Marks
                  </span>
                )}
              </div>

              <p className="text-sm font-medium text-slate-900">{q.question}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {q.options.map((opt, oi) => {
                  const rightOpt = oi === q.correctIndex;
                  const chosenWrong = picked === oi && !rightOpt;
                  return (
                    <div
                      key={oi}
                      className={`px-3 py-2 rounded border ${
                        rightOpt
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium'
                          : chosenWrong
                          ? 'bg-rose-50 border-rose-300 text-rose-900'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="font-mono mr-2">{String.fromCharCode(65 + oi)}.</span>
                      {opt}
                    </div>
                  );
                })}
              </div>

              <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                <span className="font-semibold text-slate-900">Explanation: </span>
                {q.explanation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
