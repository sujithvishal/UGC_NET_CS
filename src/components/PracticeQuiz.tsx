import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { QuizQuestion } from '../types/curriculum';

interface PracticeQuizProps {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  onCompleteQuiz: (score: number, total: number) => void;
  onContinue?: () => void;
  continueLabel?: string;
}

export const PracticeQuiz: React.FC<PracticeQuizProps> = ({
  title,
  subtitle,
  questions,
  onCompleteQuiz,
  onContinue,
  continueLabel = 'Next Subtopic',
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [submittedAll, setSubmittedAll] = useState(false);

  // Reset local quiz state when the question set changes (switching topics/sections)
  const quizSignature = questions.map((q) => q.id).join('|');
  useEffect(() => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    setSubmittedAll(false);
  }, [quizSignature]);

  const handleSelectOption = (qId: string, optionIdx: number) => {
    if (checkedQuestions[qId] || submittedAll) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleCheckQuestion = (qId: string) => {
    if (selectedAnswers[qId] === undefined) return;
    const nextChecked = { ...checkedQuestions, [qId]: true };
    setCheckedQuestions(nextChecked);

    if (Object.keys(nextChecked).length === questions.length) {
      const correct = questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;
      setSubmittedAll(true);
      onCompleteQuiz(correct, questions.length);
    }
  };

  const handleSubmitAll = () => {
    const allChecked: Record<string, boolean> = {};
    questions.forEach((q) => {
      allChecked[q.id] = true;
    });
    setCheckedQuestions(allChecked);
    setSubmittedAll(true);
    const correct = questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;
    onCompleteQuiz(correct, questions.length);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    setSubmittedAll(false);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.filter(
    (q) => (checkedQuestions[q.id] || submittedAll) && selectedAnswers[q.id] === q.correctIndex
  ).length;
  const checkedCount = Object.keys(checkedQuestions).length;

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right tabular-nums">
            <div className="text-xs text-slate-500">Checked Score</div>
            <div className="font-mono text-lg font-bold text-slate-900">
              {correctCount}/{questions.length}
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-5">
        {questions.map((q, idx) => {
          const picked = selectedAnswers[q.id];
          const isChecked = Boolean(checkedQuestions[q.id]) || submittedAll;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-700 tabular-nums">
                  Question {idx + 1} of {questions.length}
                </span>
                <div className="flex items-center gap-2">
                  <span>{q.difficulty}</span>
                  {q.yearTag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{q.yearTag}</span>
                    </>
                  )}
                </div>
              </div>

              <p className="text-[15px] font-medium text-slate-900 leading-relaxed">
                {q.question}
              </p>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRightOpt = q.correctIndex === optIdx;

                  let style = 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';
                  if (isChecked) {
                    if (isRightOpt) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isPicked && !isRightOpt) {
                      style = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      style = 'border-slate-200 bg-slate-50/50 text-slate-500';
                    }
                  } else if (isPicked) {
                    style = 'border-blue-600 bg-blue-50 text-blue-950 font-medium';
                  }

                  const optionLetter = String.fromCharCode(65 + optIdx);

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isChecked}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full px-4 py-3 rounded-lg border text-left text-sm flex items-center justify-between gap-3 transition-colors ${style} ${
                        !isChecked ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-semibold text-slate-500 shrink-0">
                          {optionLetter}.
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isChecked && isRightOpt && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          Correct
                        </span>
                      )}
                      {isChecked && isPicked && !isRightOpt && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                          <XCircle className="w-4 h-4" />
                          Incorrect
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action / Explanation */}
              {!isChecked ? (
                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    disabled={picked === undefined}
                    onClick={() => handleCheckQuestion(q.id)}
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Check Answer
                  </button>
                </div>
              ) : (
                <div
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <span className="font-semibold">Solution: </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Submit / Continue */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-600 tabular-nums">
          Answered {answeredCount} of {questions.length} · Checked {checkedCount} of {questions.length}
        </div>
        <div className="flex items-center gap-3">
          {!submittedAll && (
            <button
              type="button"
              onClick={handleSubmitAll}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Submit All & Grade
            </button>
          )}
          {submittedAll && onContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              {continueLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
