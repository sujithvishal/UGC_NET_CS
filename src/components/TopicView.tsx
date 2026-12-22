import React from 'react';
import { Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { Subject, Section, Topic, WorkspaceMode } from '../types/curriculum';
import { TopicDiagram } from './diagrams/TopicDiagram';
import { PracticeQuiz } from './PracticeQuiz';

interface TopicViewProps {
  subject: Subject;
  section: Section;
  topic: Topic;
  mode: Exclude<WorkspaceMode, 'mock-test'>;
  isCompleted: boolean;
  onToggleComplete: (topicId: string) => void;
  onChangeMode: (mode: WorkspaceMode) => void;
  onCompleteTopicQuiz: (topicId: string, score: number, total: number) => void;
  onCompleteSectionQuiz: (sectionId: string, score: number, total: number) => void;
  onNavigateTopic: (direction: 'prev' | 'next') => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const TopicView: React.FC<TopicViewProps> = ({
  subject,
  section,
  topic,
  mode,
  isCompleted,
  onToggleComplete,
  onChangeMode,
  onCompleteTopicQuiz,
  onCompleteSectionQuiz,
  onNavigateTopic,
  hasPrev,
  hasNext,
}) => {
  const sectionQuestions = section.topics.flatMap((t) => t.quiz);

  return (
    <div className="space-y-6">
      {/* Subtopic Header & Workspace Mode Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{subject.code}</span>
              <span aria-hidden="true">·</span>
              <span>Section {section.number}: {section.title}</span>
              <span aria-hidden="true">·</span>
              <span>{topic.readMinutes} min read</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              {topic.title}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">{topic.summary}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(topic.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Check className="w-4 h-4" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>

        {/* Workspace Segmented Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {(
              [
                { id: 'learn', label: 'Tutorial & Diagrams' },
                { id: 'topic-quiz', label: `Topic Quiz (${topic.quiz.length})` },
                { id: 'section-quiz', label: `Section ${section.number} Quiz (${sectionQuestions.length})` },
                { id: 'mock-test', label: `Section ${section.number} Mock Test` },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeMode(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-white text-blue-700 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mode 1: Tutorial, Diagrams, Formulas, Examples */}
      {mode === 'learn' && (
        <div className="space-y-6">
          {/* Interactive Visual Diagram */}
          <TopicDiagram type={topic.diagramType} caption={topic.diagramCaption} />

          {/* Core Concept Sections */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            {topic.concepts.map((concept, idx) => (
              <div
                key={idx}
                className={idx > 0 ? 'pt-6 border-t border-slate-100 space-y-3' : 'space-y-3'}
              >
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {concept.heading}
                </h2>
                <p className="text-[15px] text-slate-700 leading-relaxed">{concept.body}</p>
                {concept.points && concept.points.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {concept.points.map((pt, pi) => (
                      <li key={pi} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <span className="font-mono text-xs text-blue-600 font-bold mt-1">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Structured Reference & Truth Tables */}
          {topic.tables && topic.tables.length > 0 && (
            <div className="space-y-5">
              {topic.tables.map((tbl, ti) => (
                <div key={ti} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {tbl.title}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs sm:text-sm border-collapse tabular-nums">
                      <thead>
                        <tr className="bg-slate-50 border-y border-slate-200 text-slate-700">
                          {tbl.headers.map((h, hi) => (
                            <th key={hi} className="py-2.5 px-3 text-left font-semibold whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-slate-50/60">
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`py-2.5 px-3 align-top text-slate-700 ${
                                  ci === 0 ? 'font-mono font-medium text-slate-900' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Key Formulas & Exam Tips Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {topic.formulas.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Key Formulas & Identities
                </h3>
                <div className="divide-y divide-slate-100">
                  {topic.formulas.map((f, fi) => (
                    <div key={fi} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                      <div className="text-xs font-medium text-slate-500">{f.label}</div>
                      <div className="font-mono text-xs sm:text-sm font-semibold text-slate-900 bg-slate-50 px-3 py-1.5 rounded border border-slate-200">
                        {f.expression}
                      </div>
                      {f.note && <div className="text-[11px] text-slate-500">{f.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {topic.examTips.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  UGC NET Exam Pointers
                </h3>
                <ul className="space-y-3">
                  {topic.examTips.map((tip, ti) => (
                    <li key={ti} className="text-sm text-slate-700 leading-relaxed flex items-start gap-2.5">
                      <span className="font-mono text-xs font-bold text-amber-700 mt-0.5">
                        0{ti + 1}.
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Worked Examples */}
          {topic.examples.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Solved Worked Examples
              </h3>
              <div className="space-y-5 divide-y divide-slate-100">
                {topic.examples.map((ex, ei) => (
                  <div key={ei} className={ei > 0 ? 'pt-5 space-y-3' : 'space-y-3'}>
                    <div className="text-sm font-semibold text-slate-900">{ex.title}</div>
                    <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                      {ex.problem}
                    </p>
                    <ol className="space-y-1.5 pl-4 list-decimal text-sm text-slate-700">
                      {ex.steps.map((step, si) => (
                        <li key={si} className="leading-relaxed">{step}</li>
                      ))}
                    </ol>
                    <div className="text-xs font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2 inline-block">
                      Answer: {ex.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Callout to Practice Quiz + Prev/Next Topic Navigation */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => onNavigateTopic('prev')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous Topic
              </button>
              <button
                type="button"
                disabled={!hasNext}
                onClick={() => onNavigateTopic('next')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Next Topic
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onChangeMode('topic-quiz')}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Practice {topic.title} Quiz ({topic.quiz.length} Qs)
            </button>
          </div>
        </div>
      )}

      {/* Mode 2: Subtopic Practice Quiz */}
      {mode === 'topic-quiz' && (
        <PracticeQuiz
          title={`Practice Quiz: ${topic.title}`}
          subtitle={`Section ${section.number}: ${section.title} · Check each answer for detailed derivations`}
          questions={topic.quiz}
          onCompleteQuiz={(score, total) => onCompleteTopicQuiz(topic.id, score, total)}
          onContinue={hasNext ? () => onNavigateTopic('next') : undefined}
          continueLabel="Continue to Next Subtopic"
        />
      )}

      {/* Mode 3: Full Section Practice Quiz */}
      {mode === 'section-quiz' && (
        <PracticeQuiz
          title={`Section ${section.number} Practice Quiz: ${section.title}`}
          subtitle={`Comprehensive drill covering all ${section.topics.length} subtopics in this section`}
          questions={sectionQuestions}
          onCompleteQuiz={(score, total) => onCompleteSectionQuiz(section.id, score, total)}
          onContinue={() => onChangeMode('mock-test')}
          continueLabel={`Take Section ${section.number} Timed Mock`}
        />
      )}
    </div>
  );
};
