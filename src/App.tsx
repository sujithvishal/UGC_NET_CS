import { useState, useEffect, useMemo } from 'react';
import { ALL_SUBJECTS } from './data/subjects';
import { UserProgress, WorkspaceMode, MockTestResult } from './types/curriculum';
import { TopNav } from './components/TopNav';
import { SideNav } from './components/SideNav';
import { TopicView } from './components/TopicView';
import { MockTestView } from './components/MockTestView';

const STORAGE_KEY = 'ugc_net_prep_progress_v1';

const defaultProgress: UserProgress = {
  completedTopics: {},
  topicQuizBest: {},
  sectionQuizBest: {},
  mockHistory: [],
};

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedTopics: parsed.completedTopics ?? {},
      topicQuizBest: parsed.topicQuizBest ?? {},
      sectionQuizBest: parsed.sectionQuizBest ?? {},
      mockHistory: parsed.mockHistory ?? [],
    };
  } catch {
    return defaultProgress;
  }
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeSubjectId, setActiveSubjectId] = useState<string>(ALL_SUBJECTS[0].id);

  const activeSubject = useMemo(
    () => ALL_SUBJECTS.find((s) => s.id === activeSubjectId) ?? ALL_SUBJECTS[0],
    [activeSubjectId]
  );

  const [activeSectionId, setActiveSectionId] = useState<string>(
    ALL_SUBJECTS[0].sections[0].id
  );
  const [activeTopicId, setActiveTopicId] = useState<string>(
    ALL_SUBJECTS[0].sections[0].topics[0].id
  );
  const [mode, setMode] = useState<WorkspaceMode>('learn');
  const [mockScope, setMockScope] = useState<string>('full-unit');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const activeSection = useMemo(
    () =>
      activeSubject.sections.find((s) => s.id === activeSectionId) ??
      activeSubject.sections[0],
    [activeSubject, activeSectionId]
  );

  const activeTopic = useMemo(
    () =>
      activeSection.topics.find((t) => t.id === activeTopicId) ??
      activeSection.topics[0],
    [activeSection, activeTopicId]
  );

  // Flattened topic list for Previous / Next navigation within the active subject
  const flatTopics = useMemo(
    () =>
      activeSubject.sections.flatMap((sec) =>
        sec.topics.map((top) => ({ sectionId: sec.id, topicId: top.id }))
      ),
    [activeSubject]
  );

  const currentFlatIndex = flatTopics.findIndex(
    (item) => item.topicId === activeTopic.id
  );

  const handleSelectSubject = (subjectId: string) => {
    const nextSubject = ALL_SUBJECTS.find((s) => s.id === subjectId);
    if (!nextSubject) return;
    setActiveSubjectId(subjectId);
    const firstSec = nextSubject.sections[0];
    setActiveSectionId(firstSec.id);
    setActiveTopicId(firstSec.topics[0].id);
    setMode('learn');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTopic = (sectionId: string, topicId: string) => {
    setActiveSectionId(sectionId);
    setActiveTopicId(topicId);
    setMode('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTopic = (direction: 'prev' | 'next') => {
    const targetIdx = direction === 'prev' ? currentFlatIndex - 1 : currentFlatIndex + 1;
    const target = flatTopics[targetIdx];
    if (!target) return;
    handleSelectTopic(target.sectionId, target.topicId);
  };

  const handleToggleComplete = (topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedTopics: {
        ...prev.completedTopics,
        [topicId]: !prev.completedTopics[topicId],
      },
    }));
  };

  const handleCompleteTopicQuiz = (topicId: string, score: number, total: number) => {
    setProgress((prev) => {
      const prevBest = prev.topicQuizBest[topicId];
      const nextBest =
        !prevBest || score > prevBest.score ? { score, total } : prevBest;
      return {
        ...prev,
        completedTopics: {
          ...prev.completedTopics,
          [topicId]: true,
        },
        topicQuizBest: {
          ...prev.topicQuizBest,
          [topicId]: nextBest,
        },
      };
    });
  };

  const handleCompleteSectionQuiz = (sectionId: string, score: number, total: number) => {
    setProgress((prev) => {
      const prevBest = prev.sectionQuizBest[sectionId];
      const nextBest =
        !prevBest || score > prevBest.score ? { score, total } : prevBest;
      return {
        ...prev,
        sectionQuizBest: {
          ...prev.sectionQuizBest,
          [sectionId]: nextBest,
        },
      };
    });
  };

  const handleSaveMockResult = (result: MockTestResult) => {
    setProgress((prev) => ({
      ...prev,
      mockHistory: [result, ...prev.mockHistory].slice(0, 20),
    }));
  };

  const handleChangeMode = (nextMode: WorkspaceMode) => {
    if (nextMode === 'mock-test') {
      setMockScope(activeSection.id);
    }
    setMode(nextMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        subjects={ALL_SUBJECTS}
        activeSubjectId={activeSubject.id}
        onSelectSubject={handleSelectSubject}
        onOpenMockTest={() => {
          setMockScope('full-unit');
          setMode('mock-test');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      <div className="flex-1 max-w-[1600px] w-full mx-auto flex">
        <SideNav
          subject={activeSubject}
          activeSectionId={activeSection.id}
          activeTopicId={activeTopic.id}
          completedTopics={progress.completedTopics}
          onSelectTopic={handleSelectTopic}
          onStartSectionQuiz={(sectionId) => {
            const sec = activeSubject.sections.find((s) => s.id === sectionId);
            if (sec) {
              setActiveSectionId(sec.id);
              setActiveTopicId(sec.topics[0].id);
              setMode('section-quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onStartSectionMock={(sectionId) => {
            setActiveSectionId(sectionId);
            setMockScope(sectionId);
            setMode('mock-test');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          isOpenMobile={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-5xl">
          {mode === 'mock-test' ? (
            <MockTestView
              subject={activeSubject}
              initialScope={mockScope}
              mockHistory={progress.mockHistory}
              onSaveResult={handleSaveMockResult}
              onExitToTutorial={() => setMode('learn')}
            />
          ) : (
            <TopicView
              subject={activeSubject}
              section={activeSection}
              topic={activeTopic}
              mode={mode}
              isCompleted={Boolean(progress.completedTopics[activeTopic.id])}
              onToggleComplete={handleToggleComplete}
              onChangeMode={handleChangeMode}
              onCompleteTopicQuiz={handleCompleteTopicQuiz}
              onCompleteSectionQuiz={handleCompleteSectionQuiz}
              onNavigateTopic={handleNavigateTopic}
              hasPrev={currentFlatIndex > 0}
              hasNext={currentFlatIndex < flatTopics.length - 1}
            />
          )}
        </main>
      </div>
    </div>
  );
}
