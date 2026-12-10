import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Download,
  Film,
  Plus,
  Trash2,
} from 'lucide-react';
import { CURRICULUM, SKILL_DEFINITIONS, SKILL_MAP } from '../data/curriculum';
import { JournalEntry, RecordedTake, SkillKey } from '../types/course';
import { deleteRecordedTake, formatTimecode } from '../utils/storage';

interface JournalViewProps {
  activeWeek: number;
  activeSkill: SkillKey;
  entries: JournalEntry[];
  takes: RecordedTake[];
  onAddEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  onDeleteEntry: (id: string) => void;
  onTakesChanged: () => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  activeWeek,
  activeSkill,
  entries,
  takes,
  onAddEntry,
  onDeleteEntry,
  onTakesChanged,
}) => {
  const [tab, setTab] = useState<'journal' | 'tapes'>('journal');
  const [weekNumber, setWeekNumber] = useState(activeWeek);
  const [skillKey, setSkillKey] = useState<SkillKey>(activeSkill);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [nextGoal, setNextGoal] = useState('');
  const [confidenceRating, setConfidenceRating] = useState<1 | 2 | 3 | 4 | 5>(4);

  const [filterWeek, setFilterWeek] = useState<number | 'all'>('all');
  const [filterSkill, setFilterSkill] = useState<SkillKey | 'all'>('all');
  const [playbackUrls, setPlaybackUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    const urls: Record<string, string> = {};
    takes.forEach((t) => {
      urls[t.id] = URL.createObjectURL(t.blob);
    });
    setPlaybackUrls(urls);
    return () => {
      Object.values(urls).forEach((u) => URL.revokeObjectURL(u));
    };
  }, [takes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !notes.trim()) return;
    onAddEntry({
      weekNumber,
      skillKey,
      title: title.trim(),
      notes: notes.trim(),
      nextGoal: nextGoal.trim(),
      confidenceRating,
    });
    setTitle('');
    setNotes('');
    setNextGoal('');
    setConfidenceRating(4);
  };

  const filteredEntries = entries.filter((entry) => {
    if (filterWeek !== 'all' && entry.weekNumber !== filterWeek) return false;
    if (filterSkill !== 'all' && entry.skillKey !== filterSkill) return false;
    return true;
  });

  const filteredTakes = takes.filter((t) => {
    if (filterWeek !== 'all' && t.weekNumber !== filterWeek) return false;
    if (filterSkill !== 'all' && t.skillKey !== filterSkill) return false;
    return true;
  });

  const handleExportMarkdown = () => {
    const lines = [
      '# Stagecraft Conservatory — Practice Journal',
      `Exported: ${new Date().toLocaleDateString('en-GB')}`,
      '',
      ...entries.map((entry) => {
        const weekTitle =
          CURRICULUM.find((w) => w.weekNumber === entry.weekNumber)?.title ?? '';
        return [
          `## Week ${String(entry.weekNumber).padStart(2, '0')}: ${entry.title}`,
          `- Competency: ${SKILL_MAP[entry.skillKey].label} (${weekTitle})`,
          `- Confidence: ${entry.confidenceRating}/5`,
          `- Date: ${new Date(entry.createdAt).toLocaleString('en-GB')}`,
          '',
          entry.notes,
          entry.nextGoal ? `\nNext Session Goal: ${entry.nextGoal}` : '',
          '\n---\n',
        ].join('\n');
      }),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stagecraft-practice-journal.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteTake = async (id: string) => {
    await deleteRecordedTake(id);
    onTakesChanged();
  };

  return (
    <main className="mx-auto max-w-[1440px] px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Local Rehearsal Archive · Stored Privately in Your Browser
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-slate-900">
            Practice Journal &amp; Self-Tape Vault
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track vocal breakthroughs, blocking adjustments, and recorded rehearsal takes across all
            8 conservatory weeks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div role="tablist" className="inline-flex rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'journal'}
              onClick={() => setTab('journal')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                tab === 'journal'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Practice Journal ({entries.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'tapes'}
              onClick={() => setTab('tapes')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                tab === 'tapes'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              Saved Self-Tapes ({takes.length})
            </button>
          </div>

          {entries.length > 0 && (
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export Log (.md)
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Filter by week"
          value={filterWeek}
          onChange={(e) =>
            setFilterWeek(e.target.value === 'all' ? 'all' : Number(e.target.value))
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
        >
          <option value="all">All 8 Weeks</option>
          {CURRICULUM.map((w) => (
            <option key={w.weekNumber} value={w.weekNumber}>
              Week {String(w.weekNumber).padStart(2, '0')} — {w.title}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by theatrical skill"
          value={filterSkill}
          onChange={(e) =>
            setFilterSkill(e.target.value as SkillKey | 'all')
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
        >
          <option value="all">All 5 Theatre Skills</option>
          {SKILL_DEFINITIONS.map((def) => (
            <option key={def.key} value={def.key}>
              {def.label}
            </option>
          ))}
        </select>
      </div>

      {tab === 'journal' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* New Reflection Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-semibold text-slate-900">
              Log Rehearsal Reflection
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1 block">
                <span className="text-xs font-medium text-slate-600">Week</span>
                <select
                  value={weekNumber}
                  onChange={(e) => setWeekNumber(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  {CURRICULUM.map((w) => (
                    <option key={w.weekNumber} value={w.weekNumber}>
                      Week {String(w.weekNumber).padStart(2, '0')}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-medium text-slate-600">Competency</span>
                <select
                  value={skillKey}
                  onChange={(e) => setSkillKey(e.target.value as SkillKey)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  {SKILL_DEFINITIONS.map((def) => (
                    <option key={def.key} value={def.key}>
                      {def.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600">Session Focus / Title</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Stabilized breath during diagonal cross"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600">
                What Worked &amp; What Shifted
              </span>
              <textarea
                required
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Note vocal discoveries, physical tension noticed, or subtext choices..."
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600">
                Next Rehearsal Goal (Optional)
              </span>
              <input
                type="text"
                value={nextGoal}
                onChange={(e) => setNextGoal(e.target.value)}
                placeholder="e.g., Hold 2-second silent button before cutting camera"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </label>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-slate-600 block">
                Confidence Rating
              </span>
              <div className="flex items-center gap-1.5">
                {([1, 2, 3, 4, 5] as const).map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setConfidenceRating(rating)}
                    className={`h-8 w-8 rounded-md font-mono text-xs font-semibold tabular-nums cursor-pointer ${
                      confidenceRating === rating
                        ? 'bg-red-700 text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Save Journal Entry
            </button>
          </form>

          {/* Journal Entries Feed */}
          <div className="lg:col-span-7 space-y-4">
            {filteredEntries.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
                <BookOpen className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  Your rehearsal journal is ready
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Record reflections after any practical exercise to track your vocal and physical
                  growth across the 8-week course.
                </p>
              </div>
            ) : (
              filteredEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-slate-500 tabular-nums">
                        Week {String(entry.weekNumber).padStart(2, '0')} ·{' '}
                        {SKILL_MAP[entry.skillKey].label} · Confidence{' '}
                        {entry.confidenceRating}/5 ·{' '}
                        {new Date(entry.createdAt).toLocaleDateString('en-GB')}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-slate-900">
                        {entry.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label="Delete journal entry"
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                    {entry.notes}
                  </p>

                  {entry.nextGoal && (
                    <p className="pt-2 border-t border-slate-100 text-xs text-slate-600">
                      <span className="font-semibold text-slate-900">Next Goal: </span>
                      {entry.nextGoal}
                    </p>
                  )}
                </article>
              ))
            )}
          </div>
        </div>
      ) : (
        /* Saved Self-Tapes Vault */
        <div>
          {filteredTakes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
              <Film className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-slate-900">
                No self-tape recordings saved yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Open the Rehearsal Lab inside any weekly lesson to record audio or video takes
                directly in your browser.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredTakes.map((take) => (
                <article
                  key={take.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-slate-500 tabular-nums">
                        Week {String(take.weekNumber).padStart(2, '0')} ·{' '}
                        {SKILL_MAP[take.skillKey].shortLabel} ·{' '}
                        {formatTimecode(take.durationSeconds)}
                      </p>
                      <h3 className="mt-1 text-sm font-semibold text-slate-900 truncate">
                        {take.exerciseTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteTake(take.id)}
                      aria-label="Delete self-tape"
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {playbackUrls[take.id] &&
                    (take.mediaType === 'video' ? (
                      <video
                        src={playbackUrls[take.id]}
                        controls
                        className="w-full rounded-lg bg-black aspect-video"
                      />
                    ) : (
                      <audio
                        src={playbackUrls[take.id]}
                        controls
                        className="w-full"
                      />
                    ))}

                  {take.notes && (
                    <p className="text-xs text-slate-600">{take.notes}</p>
                  )}

                  <p className="text-[11px] font-mono text-slate-400">
                    Recorded {new Date(take.createdAt).toLocaleString('en-GB')}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
};
