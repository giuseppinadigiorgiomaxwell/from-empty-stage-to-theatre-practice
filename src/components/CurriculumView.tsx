import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Compass,
  Mic,
  Play,
  Theater,
} from 'lucide-react';
import {
  CURRICULUM,
  HERO_STAGE_IMAGE,
  SKILL_DEFINITIONS,
  TOTAL_CHAPTERS_COUNT,
  TOTAL_EXERCISES_COUNT,
} from '../data/curriculum';
import { CourseProgressState, WeekLesson } from '../types/course';

interface CurriculumViewProps {
  progress: CourseProgressState;
  savedTakesCount: number;
  onSelectWeek: (weekNumber: number) => void;
  onOpenRehearsalLab: () => void;
}

type SyllabusFilter = 'all' | 'in-progress' | 'completed';

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  progress,
  savedTakesCount,
  onSelectWeek,
  onOpenRehearsalLab,
}) => {
  const [filter, setFilter] = useState<SyllabusFilter>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedWeekImages, setFailedWeekImages] = useState<Record<number, boolean>>({});

  const getWeekCompletion = (week: WeekLesson) => {
    const allIds = SKILL_DEFINITIONS.flatMap((def) =>
      week.skills[def.key].exercises.map((ex) => ex.id)
    );
    const doneCount = allIds.filter((id) =>
      progress.completedExerciseIds.includes(id)
    ).length;
    return {
      doneCount,
      totalCount: allIds.length,
      isComplete: doneCount === allIds.length && allIds.length > 0,
      percent: allIds.length > 0 ? Math.round((doneCount / allIds.length) * 100) : 0,
    };
  };

  const filteredWeeks = CURRICULUM.filter((week) => {
    const stats = getWeekCompletion(week);
    if (filter === 'completed') return stats.isComplete;
    if (filter === 'in-progress') return !stats.isComplete;
    return true;
  });

  const activeWeekObj =
    CURRICULUM.find((w) => w.weekNumber === progress.activeWeek) ?? CURRICULUM[0];

  return (
    <main className="mx-auto max-w-[1440px] px-6 py-8 md:py-10 space-y-12">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-8 md:p-10">
          <div className="space-y-5">
            <p className="text-xs font-medium text-slate-500">
              8-Week English Theatre Conservatory · 5 Core Skills Per Lesson · Interactive Video &amp; Lab
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-tight text-slate-900">
              Eight Weeks from Neutral Breath to Stage Presence
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600">
              Train every theatrical discipline in English—Voice &amp; Diction, Physicality &amp;
              Blocking, Character &amp; Subtext, Improvisation &amp; Ensemble, and Script
              Analysis—paired in every weekly module with guided stage tutorials and hands-on
              rehearsal studio drills.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onSelectWeek(activeWeekObj.weekNumber)}
              className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Enter Week {String(activeWeekObj.weekNumber).padStart(2, '0')} Studio
            </button>
            <button
              type="button"
              onClick={onOpenRehearsalLab}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <Mic className="h-4 w-4 text-slate-600" aria-hidden="true" />
              Open Rehearsal Lab
            </button>
            <span className="text-xs text-slate-500">
              Current focus: Week {String(activeWeekObj.weekNumber).padStart(2, '0')} ·{' '}
              {activeWeekObj.title}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 min-h-[280px]">
          {!heroImgFailed ? (
            <img
              src={HERO_STAGE_IMAGE}
              alt="Sunlit empty wooden London theatre rehearsal stage"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 text-center text-slate-200">
              <Theater className="mb-3 h-10 w-10 text-red-400" aria-hidden="true" />
              <p className="font-display text-lg font-semibold">Stagecraft Conservatory</p>
              <p className="mt-1 text-xs text-slate-400">Rehearsal Stage &amp; Video Studio</p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 text-white">
            <p className="text-xs font-medium text-slate-200">
              Weekly Format · Video Tutorial + Practical Drills + Self-Tape
            </p>
            <p className="mt-1 font-display text-lg font-semibold">
              {activeWeekObj.monologue.title}
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label="Course Progress Overview" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Active Conservatory Week</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            Week {String(progress.activeWeek).padStart(2, '0')} / 08
          </p>
          <p className="mt-1 text-xs text-slate-500 truncate">{activeWeekObj.title}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Practical Drills Completed</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {progress.completedExerciseIds.length} / {TOTAL_EXERCISES_COUNT}
          </p>
          <p className="mt-1 text-xs text-slate-500">10 drills across 5 skills each week</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Video Chapters Watched</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {progress.watchedChapterIds.length} / {TOTAL_CHAPTERS_COUNT}
          </p>
          <p className="mt-1 text-xs text-slate-500">Guided English vocal coaching</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Local Rehearsal Archive</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {savedTakesCount} Takes · {progress.journalEntries.length} Notes
          </p>
          <p className="mt-1 text-xs text-slate-500">Saved privately on this device</p>
        </div>
      </section>

      {/* Five Core Competencies Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h2 className="font-display text-xl md:text-2xl font-semibold text-slate-900">
              Five Theatrical Competencies in Every Weekly Lesson
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              No skill is taught in isolation. Every week unites vocal craft, movement, character
              psychology, ensemble impulse, and text scoring.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            5 Disciplines × 8 Weeks = 40 Modules
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SKILL_DEFINITIONS.map((skill, idx) => (
            <div key={skill.key} className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-red-700 tabular-nums">
                0{idx + 1}. {skill.shortLabel}
              </p>
              <h3 className="text-sm font-semibold text-slate-900">{skill.label}</h3>
              <p className="text-xs leading-relaxed text-slate-600">{skill.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8-Week Syllabus Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              8-Week Course Syllabus
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Select any week to open its interactive video tutorial studio and practical drills.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter syllabus weeks"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start sm:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All 8 Weeks' },
                { id: 'in-progress', label: 'In Progress' },
                { id: 'completed', label: 'Completed' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredWeeks.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <Compass className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-slate-900">
              No weeks match this filter yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Complete all 10 exercises inside a weekly lesson to mark a week complete.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredWeeks.map((week) => {
              const stats = getWeekCompletion(week);
              const isCurrent = progress.activeWeek === week.weekNumber;
              const imgFailed = failedWeekImages[week.weekNumber];

              return (
                <article
                  key={week.weekNumber}
                  className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-white transition-shadow duration-150 hover:shadow-sm ${
                    isCurrent ? 'border-slate-400' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      {!imgFailed ? (
                        <img
                          src={week.imageUrl}
                          alt={week.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedWeekImages((prev) => ({
                              ...prev,
                              [week.weekNumber]: true,
                            }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 p-4 text-center text-slate-300">
                          <Clapperboard className="mb-2 h-7 w-7 text-red-400" aria-hidden="true" />
                          <span className="font-mono text-xs">
                            Week {String(week.weekNumber).padStart(2, '0')}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3 text-white">
                        <p className="font-mono text-xs text-slate-200 tabular-nums">
                          {week.levelLabel} · {week.estimatedMinutes} min
                        </p>
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>5 Theatre Skills · 5 Video Chapters</span>
                        <span className="font-mono tabular-nums">
                          {stats.doneCount}/{stats.totalCount}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold leading-snug text-slate-900">
                        {week.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {week.subtitle}
                      </p>

                      {/* Clean horizontal progress indicator with explicit text */}
                      <div className="pt-1 space-y-1.5">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full transition-all duration-200 ${
                              stats.isComplete ? 'bg-emerald-600' : 'bg-red-700'
                            }`}
                            style={{ width: `${stats.percent}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              stats.isComplete
                                ? 'text-emerald-700'
                                : isCurrent
                                  ? 'text-red-700'
                                  : 'text-slate-500'
                            }`}
                          >
                            {stats.isComplete && (
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            {stats.isComplete
                              ? 'Completed'
                              : isCurrent
                                ? 'Active Week'
                                : stats.doneCount > 0
                                  ? 'In Progress'
                                  : 'Ready to Start'}
                          </span>
                          <span className="font-mono text-slate-500 tabular-nums">
                            {stats.percent}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectWeek(week.weekNumber)}
                      className="flex w-full items-center justify-between text-xs font-semibold text-slate-900 transition-colors hover:text-red-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                    >
                      <span>Open Week {String(week.weekNumber).padStart(2, '0')} Lesson</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};
