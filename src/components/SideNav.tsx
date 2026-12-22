import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronRight, Check, Search } from 'lucide-react';
import { Subject } from '../types/curriculum';

interface SideNavProps {
  subject: Subject;
  activeSectionId: string;
  activeTopicId: string;
  completedTopics: Record<string, boolean>;
  onSelectTopic: (sectionId: string, topicId: string) => void;
  onStartSectionQuiz: (sectionId: string) => void;
  onStartSectionMock: (sectionId: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const SideNav: React.FC<SideNavProps> = ({
  subject,
  activeSectionId,
  activeTopicId,
  completedTopics,
  onSelectTopic,
  onStartSectionQuiz,
  onStartSectionMock,
  isOpenMobile,
  onCloseMobile,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    subject.sections.forEach((s) => {
      initial[s.id] = true;
    });
    return initial;
  });

  const totalTopics = subject.sections.reduce((acc, s) => acc + s.topics.length, 0);
  const completedCount = subject.sections.reduce(
    (acc, s) => acc + s.topics.filter((t) => completedTopics[t.id]).length,
    0
  );

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return subject.sections;
    return subject.sections
      .map((section) => ({
        ...section,
        topics: section.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            section.title.toLowerCase().includes(q)
        ),
      }))
      .filter((s) => s.topics.length > 0);
  }, [subject.sections, searchQuery]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !(prev[sectionId] ?? true),
    }));
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Unit Overview Header */}
      <div className="p-4 border-b border-slate-200 space-y-3">
        <div>
          <div className="text-xs font-medium text-blue-700">{subject.code}</div>
          <h2 className="font-display text-sm font-bold text-slate-900 mt-0.5 leading-snug">
            {subject.unitLabel}
          </h2>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            {subject.sections.length} Core Sub-sections · {totalTopics} Syllabus Topics
          </div>
        </div>

        {/* Unit Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
            <span>Unit Progress</span>
            <span className="font-mono font-semibold text-slate-900">
              {completedCount}/{totalTopics}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${totalTopics > 0 ? (completedCount / totalTopics) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Syllabus Topic Filter */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter subtopics..."
            aria-label="Filter syllabus subtopics"
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Section Accordion + Subtopics */}
      <div className="flex-1 overflow-y-auto py-2">
        {filteredSections.length === 0 ? (
          <div className="px-4 py-8 text-center text-xs text-slate-500">
            No matching subtopics found.
          </div>
        ) : (
          filteredSections.map((section) => {
            const isExpanded = searchQuery.trim().length > 0 || (expandedSections[section.id] ?? true);
            const secDone = section.topics.filter((t) => completedTopics[t.id]).length;
            const isActiveSec = section.id === activeSectionId;

            return (
              <div key={section.id} className="border-b border-slate-100 last:border-b-0">
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className={`w-full px-4 py-3 flex items-start justify-between gap-2 text-left transition-colors cursor-pointer ${
                    isActiveSec ? 'bg-slate-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                      <span>Section {section.number}</span>
                      <span aria-hidden="true">·</span>
                      <span className={secDone === section.topics.length ? 'text-emerald-700 font-semibold' : ''}>
                        {secDone}/{section.topics.length}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-900 mt-0.5 leading-snug">
                      {section.title}
                    </div>
                  </div>
                  <span className="text-slate-400 mt-1 shrink-0">
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </span>
                </button>

                {isExpanded && (
                  <div className="pb-2">
                    <ul className="space-y-0.5 px-2">
                      {section.topics.map((topic) => {
                        const isActive = topic.id === activeTopicId;
                        const isDone = Boolean(completedTopics[topic.id]);
                        return (
                          <li key={topic.id}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectTopic(section.id, topic.id);
                                onCloseMobile();
                              }}
                              className={`w-full px-2.5 py-2 rounded-md text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-blue-50 text-blue-800 font-semibold'
                                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                              }`}
                            >
                              <span className="leading-snug">{topic.title}</span>
                              {isDone && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-label="Completed" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    {/* Section Quiz & Mock Shortcut Row */}
                    <div className="px-4 pt-2 pb-1 flex items-center gap-3 text-[11px] font-medium">
                      <button
                        type="button"
                        onClick={() => {
                          onStartSectionQuiz(section.id);
                          onCloseMobile();
                        }}
                        className="text-blue-700 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Section Quiz
                      </button>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => {
                          onStartSectionMock(section.id);
                          onCloseMobile();
                        }}
                        className="text-slate-600 hover:text-slate-900 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Section Mock Test
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-80 shrink-0 h-[calc(100vh-4rem)] sticky top-16">
        {navContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {isOpenMobile && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-80 max-w-[85vw] h-full z-50">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
