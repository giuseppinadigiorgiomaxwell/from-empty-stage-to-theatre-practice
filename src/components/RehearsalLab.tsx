import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Eye,
  EyeOff,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Save,
  Square,
  Trash2,
  Video,
} from 'lucide-react';
import { SKILL_MAP } from '../data/curriculum';
import {
  PracticalExercise,
  RecordedTake,
  SkillKey,
  WeekLesson,
} from '../types/course';
import {
  deleteRecordedTake,
  formatTimecode,
  playTimerChime,
  saveRecordedTake,
} from '../utils/storage';

interface RehearsalLabProps {
  week: WeekLesson;
  activeSkill: SkillKey;
  selectedExercise: PracticalExercise | null;
  takes: RecordedTake[];
  onTakesChanged: () => void;
}

export const RehearsalLab: React.FC<RehearsalLabProps> = ({
  week,
  activeSkill,
  selectedExercise,
  takes,
  onTakesChanged,
}) => {
  // Timer State
  const initialDuration = selectedExercise?.durationSeconds ?? 120;
  const [timerMode, setTimerMode] = useState<'countdown' | 'stopwatch'>('countdown');
  const [targetSeconds, setTargetSeconds] = useState<number>(initialDuration);
  const [secondsValue, setSecondsValue] = useState<number>(initialDuration);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerDoneBanner, setTimerDoneBanner] = useState(false);

  // Teleprompter State
  const [showSubtext, setShowSubtext] = useState(true);
  const [prompterSize, setPrompterSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [autoScrollSpeed, setAutoScrollSpeed] = useState<0 | 1 | 2>(0);
  const prompterRef = useRef<HTMLDivElement | null>(null);

  // Recorder State
  const [captureMode, setCaptureMode] = useState<'video' | 'audio'>('video');
  const [mirrorPreview, setMirrorPreview] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [recordElapsed, setRecordElapsed] = useState(0);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [previewBlob, setPreviewBlob] = useState<{
    blob: Blob;
    url: string;
    duration: number;
    type: 'video' | 'audio';
  } | null>(null);
  const [takeNotes, setTakeNotes] = useState('');
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [playbackUrls, setPlaybackUrls] = useState<Record<string, string>>({});

  const liveVideoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordIntervalRef = useRef<number | null>(null);
  const recordStartRef = useRef<number>(0);

  // Sync preset when user clicks a different practical exercise
  useEffect(() => {
    const dur = selectedExercise?.durationSeconds ?? 120;
    setTimerMode('countdown');
    setTargetSeconds(dur);
    setSecondsValue(dur);
    setTimerRunning(false);
    setTimerDoneBanner(false);
  }, [selectedExercise?.id, selectedExercise?.durationSeconds, week.weekNumber]);

  // Timer tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsValue((prev) => {
        if (timerMode === 'stopwatch') {
          return prev + 1;
        }
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerDoneBanner(true);
          playTimerChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerMode]);

  // Prompter smooth auto-scroll
  useEffect(() => {
    if (autoScrollSpeed === 0) return;
    const el = prompterRef.current;
    if (!el) return;
    const stepPx = autoScrollSpeed === 1 ? 0.6 : 1.3;
    let rafId = 0;
    const scrollTick = () => {
      el.scrollTop += stepPx;
      rafId = requestAnimationFrame(scrollTick);
    };
    rafId = requestAnimationFrame(scrollTick);
    return () => cancelAnimationFrame(rafId);
  }, [autoScrollSpeed]);

  // Clean up media stream & object URLs on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (recordIntervalRef.current) {
        window.clearInterval(recordIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const nextUrls: Record<string, string> = {};
    takes.forEach((t) => {
      nextUrls[t.id] = URL.createObjectURL(t.blob);
    });
    setPlaybackUrls(nextUrls);
    return () => {
      Object.values(nextUrls).forEach((u) => URL.revokeObjectURL(u));
    };
  }, [takes]);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (liveVideoRef.current) {
      liveVideoRef.current.srcObject = null;
    }
  };

  const handleStartRecording = async () => {
    setPermissionError(null);
    setSaveFeedback(null);

    if (previewBlob) {
      URL.revokeObjectURL(previewBlob.url);
      setPreviewBlob(null);
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setPermissionError(
        'Audio/video recording is not supported in this browser environment.'
      );
      return;
    }

    try {
      const constraints: MediaStreamConstraints =
        captureMode === 'video'
          ? { video: { facingMode: 'user' }, audio: true }
          : { audio: true };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      if (captureMode === 'video' && liveVideoRef.current) {
        liveVideoRef.current.srcObject = stream;
        void liveVideoRef.current.play().catch(() => {});
      }

      const preferredTypes =
        captureMode === 'video'
          ? ['video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4']
          : ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const supportedMime =
        preferredTypes.find((type) => MediaRecorder.isTypeSupported(type)) ?? '';

      const recorder = supportedMime
        ? new MediaRecorder(stream, { mimeType: supportedMime })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const elapsed = Math.max(
          1,
          Math.round((Date.now() - recordStartRef.current) / 1000)
        );
        const finalMime =
          recorder.mimeType ||
          (captureMode === 'video' ? 'video/webm' : 'audio/webm');
        const blob = new Blob(chunksRef.current, { type: finalMime });
        const url = URL.createObjectURL(blob);
        setPreviewBlob({
          blob,
          url,
          duration: elapsed,
          type: captureMode,
        });
        stopCameraStream();
      };

      mediaRecorderRef.current = recorder;
      recordStartRef.current = Date.now();
      setRecordElapsed(0);
      setIsRecording(true);
      recorder.start(250);

      recordIntervalRef.current = window.setInterval(() => {
        setRecordElapsed(Math.round((Date.now() - recordStartRef.current) / 1000));
      }, 500);
    } catch (err) {
      stopCameraStream();
      const message =
        err instanceof Error ? err.message : 'Camera or microphone permission denied.';
      setPermissionError(
        `Unable to access ${captureMode === 'video' ? 'camera/microphone' : 'microphone'}: ${message}. Check browser permissions and try again.`
      );
    }
  };

  const handleStopRecording = () => {
    if (recordIntervalRef.current) {
      window.clearInterval(recordIntervalRef.current);
      recordIntervalRef.current = null;
    }
    setIsRecording(false);
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== 'inactive'
    ) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleSaveTake = async () => {
    if (!previewBlob) return;
    const take: RecordedTake = {
      id: `take-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      weekNumber: week.weekNumber,
      skillKey: activeSkill,
      exerciseId: selectedExercise?.id ?? `w${week.weekNumber}-general`,
      exerciseTitle: selectedExercise?.title ?? week.monologue.title,
      mediaType: previewBlob.type,
      mimeType: previewBlob.blob.type,
      blob: previewBlob.blob,
      durationSeconds: previewBlob.duration,
      createdAt: new Date().toISOString(),
      notes: takeNotes.trim(),
    };

    try {
      await saveRecordedTake(take);
      URL.revokeObjectURL(previewBlob.url);
      setPreviewBlob(null);
      setTakeNotes('');
      setSaveFeedback('Take saved privately to your local Rehearsal Vault.');
      onTakesChanged();
    } catch {
      setPermissionError('Failed to write recording to local IndexedDB storage.');
    }
  };

  const handleDeleteTake = async (id: string) => {
    await deleteRecordedTake(id);
    onTakesChanged();
  };

  const weekTakes = takes.filter((t) => t.weekNumber === week.weekNumber);

  const selectCountdownPreset = (secs: number) => {
    setTimerMode('countdown');
    setTargetSeconds(secs);
    setSecondsValue(secs);
    setTimerRunning(false);
    setTimerDoneBanner(false);
  };

  return (
    <div className="space-y-6">
      {/* Rehearsal Timer + Self-Tape Studio */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Timer Card */}
        <div className="xl:col-span-5 rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Rehearsal Timer
              </h3>
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setTimerMode('countdown');
                    setSecondsValue(targetSeconds);
                    setTimerRunning(false);
                    setTimerDoneBanner(false);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    timerMode === 'countdown'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  Countdown
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerMode('stopwatch');
                    setSecondsValue(0);
                    setTimerRunning(false);
                    setTimerDoneBanner(false);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    timerMode === 'stopwatch'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  Stopwatch
                </button>
              </div>
            </div>

            {selectedExercise && (
              <p className="mt-1.5 text-xs text-slate-500 truncate">
                Drill: {selectedExercise.title}
              </p>
            )}

            <div className="my-5 rounded-xl bg-slate-950 px-5 py-6 text-center">
              <p className="font-mono text-4xl font-semibold tracking-tight text-white tabular-nums">
                {formatTimecode(secondsValue)}
              </p>
              <p className="mt-1.5 text-xs text-slate-400">
                {timerDoneBanner
                  ? 'Time complete — take two calm breaths before reviewing'
                  : timerMode === 'countdown'
                    ? `Target duration: ${formatTimecode(targetSeconds)}`
                    : 'Open rehearsal stopwatch'}
              </p>
            </div>

            {timerMode === 'countdown' && (
              <div className="flex flex-wrap gap-1.5">
                {[60, 90, 120, 150, 180, 300].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => selectCountdownPreset(sec)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums cursor-pointer ${
                      targetSeconds === sec
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {sec >= 60 ? `${sec / 60}m` : `${sec}s`}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setTimerDoneBanner(false);
                setTimerRunning((r) => !r);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
            >
              {timerRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause Timer
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Start Timer
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setTimerDoneBanner(false);
                setSecondsValue(timerMode === 'countdown' ? targetSeconds : 0);
              }}
              aria-label="Reset timer"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Local Audio/Video Self-Tape Studio */}
        <div className="xl:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Self-Tape Recorder (Local Device)
              </h3>
              <p className="text-xs text-slate-500">
                Record audio or camera video takes for Week {String(week.weekNumber).padStart(2, '0')} ·{' '}
                {SKILL_MAP[activeSkill].label}
              </p>
            </div>

            <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
              <button
                type="button"
                disabled={isRecording}
                onClick={() => setCaptureMode('video')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer disabled:opacity-50 ${
                  captureMode === 'video'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600'
                }`}
              >
                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                Video + Audio
              </button>
              <button
                type="button"
                disabled={isRecording}
                onClick={() => setCaptureMode('audio')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer disabled:opacity-50 ${
                  captureMode === 'audio'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600'
                }`}
              >
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                Audio Only
              </button>
            </div>
          </div>

          {/* Live Stage Camera / Preview Viewport */}
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-slate-950 flex items-center justify-center">
            {previewBlob ? (
              previewBlob.type === 'video' ? (
                <video
                  src={previewBlob.url}
                  controls
                  className="h-full w-full object-contain bg-black"
                />
              ) : (
                <div className="w-full max-w-md px-6 text-center space-y-3">
                  <Mic className="mx-auto h-8 w-8 text-red-400" aria-hidden="true" />
                  <p className="text-sm font-medium text-white">
                    Recorded Audio Take ({formatTimecode(previewBlob.duration)})
                  </p>
                  <audio src={previewBlob.url} controls className="w-full" />
                </div>
              )
            ) : captureMode === 'video' ? (
              <>
                <video
                  ref={liveVideoRef}
                  muted
                  playsInline
                  className={`h-full w-full object-cover ${
                    mirrorPreview ? 'scale-x-[-1]' : ''
                  } ${isRecording ? 'opacity-100' : 'opacity-0'}`}
                />
                {!isRecording && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-slate-300">
                    <Camera className="mb-2.5 h-8 w-8 text-slate-400" aria-hidden="true" />
                    <p className="text-sm font-medium text-white">
                      Ready for Self-Tape Capture
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-slate-400">
                      Position your eye-line just beside the lens. Nothing leaves your browser.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center text-slate-300">
                <Mic
                  className={`mb-2.5 h-8 w-8 ${
                    isRecording ? 'text-red-500' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-white">
                  {isRecording
                    ? 'Capturing Voice & Diction...'
                    : 'Ready for Audio-Only Recording'}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Ideal for vocal projection, breath support, and text clarity audits.
                </p>
              </div>
            )}

            {isRecording && (
              <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-md bg-red-700 px-2.5 py-1 text-xs font-mono font-semibold text-white tabular-nums">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
                REC · {formatTimecode(recordElapsed)}
              </div>
            )}
          </div>

          {permissionError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
            >
              {permissionError}
            </div>
          )}

          {saveFeedback && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800">
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{saveFeedback}</span>
            </div>
          )}

          {/* Controls */}
          {!previewBlob ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              {!isRecording ? (
                <button
                  type="button"
                  onClick={() => void handleStartRecording()}
                  className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                >
                  {captureMode === 'video' ? (
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Start {captureMode === 'video' ? 'Video' : 'Audio'} Recording
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStopRecording}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  Stop Recording
                </button>
              )}

              {captureMode === 'video' && (
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mirrorPreview}
                    onChange={(e) => setMirrorPreview(e.target.checked)}
                    className="accent-red-700"
                  />
                  Mirror camera preview
                </label>
              )}
            </div>
          ) : (
            <div className="space-y-3 pt-1">
              <input
                type="text"
                value={takeNotes}
                onChange={(e) => setTakeNotes(e.target.value)}
                placeholder="Optional rehearsal note (e.g., 'Clean beat 2 cross, watch final consonant')"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-red-700"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleSaveTake()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  Save Take Locally
                </button>
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(previewBlob.url);
                    setPreviewBlob(null);
                    setTakeNotes('');
                  }}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Discard &amp; Re-Record
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Monologue & Exercise Teleprompter */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Script &amp; Monologue Prompter: {week.monologue.title}
            </h3>
            <p className="text-xs text-slate-500">
              {week.monologue.playwrightStyle} · {week.monologue.context}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSubtext((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {showSubtext ? (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {showSubtext ? 'Hide Subtext' : 'Show Subtext'}
            </button>

            <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setPrompterSize(sz)}
                  className={`rounded-md px-2 py-1 text-xs font-medium uppercase cursor-pointer ${
                    prompterSize === sz
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
              {(
                [
                  { val: 0, label: 'Static' },
                  { val: 1, label: 'Slow Scroll' },
                  { val: 2, label: 'Steady Scroll' },
                ] as const
              ).map((sp) => (
                <button
                  key={sp.val}
                  type="button"
                  onClick={() => setAutoScrollSpeed(sp.val)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    autoScrollSpeed === sp.val
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          ref={prompterRef}
          className="max-h-72 overflow-y-auto rounded-xl bg-slate-950 p-6 space-y-5 text-white"
        >
          {selectedExercise?.prompterText && (
            <div className="pb-4 border-b border-slate-800">
              <p className="font-mono text-xs text-red-400">
                ACTIVE EXERCISE PROMPT · {selectedExercise.title.toUpperCase()}
              </p>
              <p
                className={`mt-2 font-display leading-relaxed text-slate-100 ${
                  prompterSize === 'sm'
                    ? 'text-base'
                    : prompterSize === 'lg'
                      ? 'text-2xl'
                      : 'text-xl'
                }`}
              >
                “{selectedExercise.prompterText}”
              </p>
            </div>
          )}

          {week.monologue.lines.map((line, index) => (
            <div key={index} className="space-y-1.5">
              {line.cue && (
                <p className="font-mono text-xs text-slate-400">{line.cue}</p>
              )}
              <p
                className={`font-display leading-relaxed text-white ${
                  prompterSize === 'sm'
                    ? 'text-base'
                    : prompterSize === 'lg'
                      ? 'text-2xl'
                      : 'text-xl'
                }`}
              >
                {line.text}
              </p>
              {showSubtext && (
                <p className="text-xs italic text-slate-300">
                  Direction: {line.subtext}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Saved Takes for Current Week */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-sm font-semibold text-slate-900">
            Week {String(week.weekNumber).padStart(2, '0')} Saved Self-Tapes
          </h3>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {weekTakes.length} saved
          </span>
        </div>

        {weekTakes.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">
            No recordings saved for this week yet. Use the Self-Tape Recorder above to capture
            your first rehearsal take.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weekTakes.map((take) => (
              <div
                key={take.id}
                className="rounded-lg border border-slate-200 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {take.exerciseTitle}
                    </p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      {SKILL_MAP[take.skillKey].shortLabel} · {take.mediaType.toUpperCase()} ·{' '}
                      {formatTimecode(take.durationSeconds)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteTake(take.id)}
                    aria-label="Delete recorded take"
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
                      className="w-full rounded-md bg-black aspect-video"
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
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
