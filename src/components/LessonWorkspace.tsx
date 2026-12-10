import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mic,
  Play,
} from 'lucide-react';
import { CURRICULUM, SKILL_DEFINITIONS } from '../data/curriculum';
import {
  CourseProgressState,
  PracticalExercise,
  RecordedTake,
  SkillKey,
} from '../types/course';
import { formatTimecode } from '../utils/storage';
import { RehearsalLab } from './RehearsalLab';
import { VideoTutorialStudio } from './VideoTutorialStudio';

interface LessonWorkspaceProps {
  progress: CourseProgressState;
  stageMode: 'tutorial' | 'rehearsal';
  takes: RecordedTake[];
  onChangeStageMode: (mode: 'tutorial' | 'rehearsal') => void;
  onSelectWeek: (weekNumber: number) => void;
  onSelectSkill: (skill: SkillKey) => void;
  onToggleExerciseComplete: (exerciseId: string) => void;
  onMarkChapterWatched: (chapterId: string) => void;
  onToggleVoice: () => void;
  onToggleCaptions: () => void;
  onChangePlaybackRate: (rate: 0.75 | 1 | 1.25) => void;
  onUpdateRubricScore: (weekNumber: number, skill: SkillKey, score: number) => void;
  onTakesChanged: () => void;
  onOpenJournal: () => void;
}

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  progress,
  stageMode,
  takes,
  onChangeStageMode,
  onSelectWeek,
  onSelectSkill,
  onToggleExerciseComplete,
  onMarkChapterWatched,
  onToggleVoice,
  onToggleCaptions,
  onChangePlaybackRate,
  onUpdateRubricScore,
  onTakesChanged,
  onOpenJournal,
}) => {
  const week =
    CURRICULUM.find((w) => w.weekNumber === progress.activeWeek) ?? CURRICULUM[0];
  const activeSkillModule = week.skills[progress.activeSkill];

  const [selectedExercise, setSelectedExercise] = useState<PracticalExercise | null>(
    activeSkillModule.exercises[0] ?? null
  );

  const handleSkillClick = (skillKey: SkillKey) => {
    onSelectSkill(skillKey);
    const first = week.skills[skillKey].exercises[0] ?? null;
    setSelectedExercise(first);
  };

  const handlePracticeExercise = (exercise: PracticalExercise) => {
    setSelectedExercise(exercise);
    onChangeStageMode('rehearsal');
  };

  const weekExerciseIds = SKILL_DEFINITIONS.flatMap((def) =>
    week.skills[def.key].exercises.map((ex) => ex.id)
  );
  const weekDoneCount = weekExerciseIds.filter((id) =>
    progress.completedExerciseIds.includes(id)
  ).length;

  const weekRubric = progress.rubrics[week.weekNumber]?.scores ?? {
    voice: 0,
    physicality: 0,
    character: 0,
    improvisation: 0,
    script: 0,
  };

  return (
    <main className="mx-auto max-w-[1440px] px-6 py-6 md:py-8 space-y-6">
      {/* Compact 8-Week Selector Strip */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4 overflow-x-auto">
        <div className="flex items-center gap-1.5">
          {CURRICULUM.map((w) => {
            const isCurrent = w.weekNumber === week.weekNumber;
            return (
              <button
                key={w.weekNumber}
                type="button"
                onClick={() => {
                  onSelectWeek(w.weekNumber);
                  setSelectedExercise(
                    w.skills[progress.activeSkill].exercises[0] ?? null
                  );
                }}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                Week {String(w.weekNumber).padStart(2, '0')}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={week.weekNumber === 1}
            onClick={() => onSelectWeek(week.weekNumber - 1)}
            aria-label="Previous week"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={week.weekNumber === 8}
            onClick={() => onSelectWeek(week.weekNumber + 1)}
            aria-label="Next week"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Lesson Header + Workspace Mode Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            {week.levelLabel} · {week.estimatedMinutes} min · 5 Core Theatre Skills ·{' '}
            <span className="font-mono tabular-nums">
              {weekDoneCount}/{weekExerciseIds.length} drills completed
            </span>
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
            {week.title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            {week.themeSummary}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Workspace Stage Mode"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start lg:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={stageMode === 'tutorial'}
            onClick={() => onChangeStageMode('tutorial')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              stageMode === 'tutorial'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Video Tutorial Studio
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={stageMode === 'rehearsal'}
            onClick={() => onChangeStageMode('rehearsal')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              stageMode === 'rehearsal'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            Rehearsal Lab &amp; Self-Tape
          </button>
        </div>
      </div>

      {/* Two-Zone Educational Sandbox Layout (Left Stage 60% / Right Skill & Exercise Deck 40%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Video Tutorial or Rehearsal Lab */}
        <section className="lg:col-span-7 space-y-6">
          {stageMode === 'tutorial' ? (
            <VideoTutorialStudio
              week={week}
              activeSkill={progress.activeSkill}
              watchedChapterIds={progress.watchedChapterIds}
              voiceEnabled={progress.voiceEnabled}
              captionsEnabled={progress.captionsEnabled}
              playbackRate={progress.playbackRate}
              onSelectSkill={handleSkillClick}
              onMarkChapterWatched={onMarkChapterWatched}
              onToggleVoice={onToggleVoice}
              onToggleCaptions={onToggleCaptions}
              onChangePlaybackRate={onChangePlaybackRate}
            />
          ) : (
            <RehearsalLab
              week={week}
              activeSkill={progress.activeSkill}
              selectedExercise={selectedExercise}
              takes={takes}
              onTakesChanged={onTakesChanged}
            />
          )}
        </section>

        {/* Right Zone: 5-Skill Control & Practical Exercise Deck */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Theatrical Skills in Week {String(week.weekNumber).padStart(2, '0')}
                </h2>
                <span className="text-xs text-slate-500">Select competency</span>
              </div>

              {/* 5-Skill Segmented Selector */}
              <div
                role="tablist"
                aria-label="Weekly theatrical competencies"
                className="grid grid-cols-5 gap-1 rounded-lg bg-slate-100 p-1"
              >
                {SKILL_DEFINITIONS.map((def) => {
                  const mod = week.skills[def.key];
                  const doneCount = mod.exercises.filter((ex) =>
                    progress.completedExerciseIds.includes(ex.id)
                  ).length;
                  const isActive = progress.activeSkill === def.key;

                  return (
                    <button
                      key={def.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSkillClick(def.key)}
                      className={`flex flex-col items-center justify-center rounded-md px-1.5 py-2 text-center transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span className="text-xs font-semibold whitespace-nowrap truncate max-w-full">
                        {def.shortLabel}
                      </span>
                      <span
                        className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                          doneCount === mod.exercises.length
                            ? 'text-emerald-700 font-semibold'
                            : 'text-slate-400'
                        }`}
                      >
                        {doneCount}/{mod.exercises.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Skill Objective & Director Tip */}
            <div className="space-y-2 pb-4 border-b border-slate-100">
              <p className="text-xs font-medium text-red-700">
                {SKILL_DEFINITIONS.find((d) => d.key === progress.activeSkill)?.label}
              </p>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                {activeSkillModule.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeSkillModule.objective}
              </p>
              <p className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">Conservatory Note: </span>
                {activeSkillModule.coachTip}
              </p>
            </div>

            {/* Practical Exercises List */}
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Practical Exercises to Follow
              </h4>

              {activeSkillModule.exercises.map((ex, index) => {
                const isDone = progress.completedExerciseIds.includes(ex.id);
                const isFocused = selectedExercise?.id === ex.id;

                return (
                  <div
                    key={ex.id}
                    className={`rounded-xl border p-4 space-y-3 transition-colors ${
                      isFocused
                        ? 'border-slate-400 bg-slate-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs text-slate-500 font-mono tabular-nums">
                          Exercise 0{index + 1} · {ex.focusTag} ·{' '}
                          {formatTimecode(ex.durationSeconds)}
                        </p>
                        <h5 className="text-sm font-semibold text-slate-900">
                          {ex.title}
                        </h5>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleExerciseComplete(ex.id)}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {isDone ? 'Completed' : 'Mark Done'}
                      </button>
                    </div>

                    <p className="text-xs text-slate-600">{ex.objective}</p>

                    <ol className="space-y-1.5 pl-4 text-xs text-slate-700 list-decimal">
                      {ex.steps.map((step, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ol>

                    <p className="text-xs text-slate-500 pt-1 border-t border-slate-100">
                      <span className="font-semibold text-slate-700">Self-Check: </span>
                      {ex.selfCheckQuestion}
                    </p>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handlePracticeExercise(ex)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Practice in Lab ({Math.round(ex.durationSeconds / 60)}m)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weekly 5-Skill Self-Assessment Rubric */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Week {String(week.weekNumber).padStart(2, '0')} Self-Assessment Rubric
                </h3>
                <p className="text-xs text-slate-500">
                  Rate your current mastery (1 = Emerging, 5 = Stage-Ready)
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenJournal}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Open Journal
              </button>
            </div>

            <div className="space-y-2.5">
              {SKILL_DEFINITIONS.map((def) => {
                const currentScore = weekRubric[def.key] ?? 0;
                return (
                  <div
                    key={def.key}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="font-medium text-slate-700 w-36 truncate">
                      {def.label}
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() =>
                            onUpdateRubricScore(week.weekNumber, def.key, num)
                          }
                          aria-label={`Rate ${def.label} ${num} out of 5`}
                          className={`h-7 w-7 rounded-md font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                            currentScore === num
                              ? 'bg-red-700 text-white'
                              : currentScore > num
                                ? 'bg-slate-200 text-slate-900'
                                : 'border border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
