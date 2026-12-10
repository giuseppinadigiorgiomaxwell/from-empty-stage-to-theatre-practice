import { useCallback, useEffect, useState } from 'react';
import { CurriculumView } from './components/CurriculumView';
import { JournalView } from './components/JournalView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { AppRoute, TopNav } from './components/TopNav';
import { JournalEntry, RecordedTake, SkillKey } from './types/course';
import {
  listRecordedTakes,
  loadProgressState,
  saveProgressState,
} from './utils/storage';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('curriculum');
  const [progress, setProgress] = useState(() => loadProgressState());
  const [takes, setTakes] = useState<RecordedTake[]>([]);

  const refreshTakes = useCallback(async () => {
    const loaded = await listRecordedTakes();
    setTakes(loaded);
  }, []);

  useEffect(() => {
    void refreshTakes();
  }, [refreshTakes]);

  useEffect(() => {
    saveProgressState(progress);
  }, [progress]);

  const handleSelectWeek = (weekNumber: number) => {
    setProgress((prev) => ({ ...prev, activeWeek: weekNumber }));
    if (route === 'curriculum' || route === 'journal') {
      setRoute('studio');
    }
  };

  const handleNavigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleExerciseComplete = (exerciseId: string) => {
    setProgress((prev) => {
      const exists = prev.completedExerciseIds.includes(exerciseId);
      return {
        ...prev,
        completedExerciseIds: exists
          ? prev.completedExerciseIds.filter((id) => id !== exerciseId)
          : [...prev.completedExerciseIds, exerciseId],
      };
    });
  };

  const handleMarkChapterWatched = useCallback((chapterId: string) => {
    setProgress((prev) => {
      if (prev.watchedChapterIds.includes(chapterId)) return prev;
      return {
        ...prev,
        watchedChapterIds: [...prev.watchedChapterIds, chapterId],
      };
    });
  }, []);

  const handleUpdateRubricScore = (
    weekNumber: number,
    skill: SkillKey,
    score: number
  ) => {
    setProgress((prev) => {
      const existing = prev.rubrics[weekNumber]?.scores ?? {
        voice: 0,
        physicality: 0,
        character: 0,
        improvisation: 0,
        script: 0,
      };
      return {
        ...prev,
        rubrics: {
          ...prev.rubrics,
          [weekNumber]: {
            weekNumber,
            scores: {
              ...existing,
              [skill]: score,
            },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleAddJournalEntry = (
    entry: Omit<JournalEntry, 'id' | 'createdAt'>
  ) => {
    const newEntry: JournalEntry = {
      ...entry,
      id: `journal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    setProgress((prev) => ({
      ...prev,
      journalEntries: [newEntry, ...prev.journalEntries],
    }));
  };

  const handleDeleteJournalEntry = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((e) => e.id !== id),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeRoute={route}
        activeWeek={progress.activeWeek}
        onNavigate={handleNavigate}
        onResumeActiveWeek={() => {
          setRoute('studio');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <div className="flex-1">
        {route === 'curriculum' && (
          <CurriculumView
            progress={progress}
            savedTakesCount={takes.length}
            onSelectWeek={(weekNumber) => {
              setProgress((prev) => ({ ...prev, activeWeek: weekNumber }));
              setRoute('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenRehearsalLab={() => {
              setRoute('rehearsal');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {(route === 'studio' || route === 'rehearsal') && (
          <LessonWorkspace
            progress={progress}
            stageMode={route === 'rehearsal' ? 'rehearsal' : 'tutorial'}
            takes={takes}
            onChangeStageMode={(mode) =>
              setRoute(mode === 'rehearsal' ? 'rehearsal' : 'studio')
            }
            onSelectWeek={handleSelectWeek}
            onSelectSkill={(skill) =>
              setProgress((prev) => ({ ...prev, activeSkill: skill }))
            }
            onToggleExerciseComplete={handleToggleExerciseComplete}
            onMarkChapterWatched={handleMarkChapterWatched}
            onToggleVoice={() =>
              setProgress((prev) => ({
                ...prev,
                voiceEnabled: !prev.voiceEnabled,
              }))
            }
            onToggleCaptions={() =>
              setProgress((prev) => ({
                ...prev,
                captionsEnabled: !prev.captionsEnabled,
              }))
            }
            onChangePlaybackRate={(rate) =>
              setProgress((prev) => ({ ...prev, playbackRate: rate }))
            }
            onUpdateRubricScore={handleUpdateRubricScore}
            onTakesChanged={() => void refreshTakes()}
            onOpenJournal={() => {
              setRoute('journal');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route === 'journal' && (
          <JournalView
            activeWeek={progress.activeWeek}
            activeSkill={progress.activeSkill}
            entries={progress.journalEntries}
            takes={takes}
            onAddEntry={handleAddJournalEntry}
            onDeleteEntry={handleDeleteJournalEntry}
            onTakesChanged={() => void refreshTakes()}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white py-5 mt-12">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-3 px-6 text-xs text-slate-500">
          <span>Stagecraft Conservatory · 8-Week English Theatre Curriculum</span>
          <span>Progress, rehearsal notes, and recordings are stored locally in your browser.</span>
        </div>
      </footer>
    </div>
  );
}
