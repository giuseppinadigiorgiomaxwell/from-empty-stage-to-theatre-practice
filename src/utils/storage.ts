import { CourseProgressState, RecordedTake } from '../types/course';

const PROGRESS_STORAGE_KEY = 'stagecraft_conservatory_progress_v1';
const DB_NAME = 'stagecraft_conservatory_media';
const DB_VERSION = 1;
const STORE_NAME = 'recorded_takes';

export const DEFAULT_PROGRESS_STATE: CourseProgressState = {
  activeWeek: 1,
  activeSkill: 'voice',
  completedExerciseIds: [],
  watchedChapterIds: [],
  journalEntries: [],
  rubrics: {},
  voiceEnabled: true,
  captionsEnabled: true,
  playbackRate: 1,
};

export function loadProgressState(): CourseProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROGRESS_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
    return {
      ...DEFAULT_PROGRESS_STATE,
      ...parsed,
      completedExerciseIds: Array.isArray(parsed.completedExerciseIds)
        ? parsed.completedExerciseIds
        : [],
      watchedChapterIds: Array.isArray(parsed.watchedChapterIds)
        ? parsed.watchedChapterIds
        : [],
      journalEntries: Array.isArray(parsed.journalEntries)
        ? parsed.journalEntries
        : [],
      rubrics: parsed.rubrics && typeof parsed.rubrics === 'object' ? parsed.rubrics : {},
    };
  } catch {
    return DEFAULT_PROGRESS_STATE;
  }
}

export function saveProgressState(state: CourseProgressState): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function openTakesDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Unable to open rehearsal takes database.'));
  });
}

export async function saveRecordedTake(take: RecordedTake): Promise<void> {
  const db = await openTakesDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(take);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Failed to save rehearsal take.'));
    };
  });
}

export async function listRecordedTakes(): Promise<RecordedTake[]> {
  try {
    const db = await openTakesDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const request = tx.objectStore(STORE_NAME).getAll();
      request.onsuccess = () => {
        const items = (request.result as RecordedTake[]) ?? [];
        items.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        db.close();
        resolve(items);
      };
      request.onerror = () => {
        db.close();
        reject(request.error ?? new Error('Failed to load rehearsal takes.'));
      };
    });
  } catch {
    return [];
  }
}

export async function deleteRecordedTake(id: string): Promise<void> {
  const db = await openTakesDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Failed to delete rehearsal take.'));
    };
  });
}

export function playTimerChime(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.18);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
    setTimeout(() => {
      void ctx.close();
    }, 1000);
  } catch {
    // Ignore audio context restrictions
  }
}

export function formatTimecode(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
