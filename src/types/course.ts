export type SkillKey =
  | 'voice'
  | 'physicality'
  | 'character'
  | 'improvisation'
  | 'script';

export type StageVisualMode =
  | 'breath-wave'
  | 'resonance-bars'
  | 'stage-blocking'
  | 'subtext-beats'
  | 'ensemble-circle'
  | 'script-scoring';

export interface SkillDefinition {
  key: SkillKey;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface VideoChapter {
  id: string;
  skillKey: SkillKey;
  title: string;
  startSec: number;
  durationSec: number;
  visualMode: StageVisualMode;
  coachScript: string;
  keyCue: string;
  stagePoints: Array<{
    label: string;
    x: number; // 0..1 normalized stage width
    y: number; // 0..1 normalized stage depth
  }>;
}

export interface PracticalExercise {
  id: string;
  title: string;
  durationSeconds: number;
  focusTag: string;
  objective: string;
  steps: string[];
  selfCheckQuestion: string;
  prompterText?: string;
}

export interface SkillModule {
  skillKey: SkillKey;
  title: string;
  objective: string;
  coachTip: string;
  exercises: PracticalExercise[];
}

export interface MonologueExcerpt {
  title: string;
  playwrightStyle: string;
  context: string;
  lines: Array<{
    cue?: string;
    text: string;
    subtext: string;
  }>;
}

export interface WeekLesson {
  weekNumber: number;
  title: string;
  subtitle: string;
  levelLabel: string;
  estimatedMinutes: number;
  themeSummary: string;
  imageUrl: string;
  imageAlt: string;
  monologue: MonologueExcerpt;
  videoChapters: VideoChapter[];
  skills: Record<SkillKey, SkillModule>;
}

export interface JournalEntry {
  id: string;
  weekNumber: number;
  skillKey: SkillKey;
  title: string;
  notes: string;
  nextGoal: string;
  confidenceRating: 1 | 2 | 3 | 4 | 5;
  createdAt: string;
}

export interface RubricAssessment {
  weekNumber: number;
  scores: Record<SkillKey, number>; // 0 (unrated) or 1..5
  updatedAt: string;
}

export interface CourseProgressState {
  activeWeek: number;
  activeSkill: SkillKey;
  completedExerciseIds: string[];
  watchedChapterIds: string[];
  journalEntries: JournalEntry[];
  rubrics: Record<number, RubricAssessment>;
  voiceEnabled: boolean;
  captionsEnabled: boolean;
  playbackRate: 0.75 | 1 | 1.25;
}

export interface RecordedTake {
  id: string;
  weekNumber: number;
  skillKey: SkillKey;
  exerciseId: string;
  exerciseTitle: string;
  mediaType: 'audio' | 'video';
  mimeType: string;
  blob: Blob;
  durationSeconds: number;
  createdAt: string;
  notes: string;
}
