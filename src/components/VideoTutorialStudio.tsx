import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Captions,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SKILL_MAP } from '../data/curriculum';
import { SkillKey, VideoChapter, WeekLesson } from '../types/course';
import { formatTimecode } from '../utils/storage';

interface VideoTutorialStudioProps {
  week: WeekLesson;
  activeSkill: SkillKey;
  watchedChapterIds: string[];
  voiceEnabled: boolean;
  captionsEnabled: boolean;
  playbackRate: 0.75 | 1 | 1.25;
  onSelectSkill: (skill: SkillKey) => void;
  onMarkChapterWatched: (chapterId: string) => void;
  onToggleVoice: () => void;
  onToggleCaptions: () => void;
  onChangePlaybackRate: (rate: 0.75 | 1 | 1.25) => void;
}

export const VideoTutorialStudio: React.FC<VideoTutorialStudioProps> = ({
  week,
  activeSkill,
  watchedChapterIds,
  voiceEnabled,
  captionsEnabled,
  playbackRate,
  onSelectSkill,
  onMarkChapterWatched,
  onToggleVoice,
  onToggleCaptions,
  onChangePlaybackRate,
}) => {
  const chapters = week.videoChapters;
  const totalDuration = useMemo(
    () => chapters.reduce((acc, ch) => acc + ch.durationSec, 0),
    [chapters]
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [englishVoices, setEnglishVoices] = useState<SpeechSynthesisVoice[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);
  const spokenChapterIdRef = useRef<string | null>(null);

  const activeChapter: VideoChapter = useMemo(() => {
    for (let i = chapters.length - 1; i >= 0; i--) {
      if (currentTime >= chapters[i].startSec) {
        return chapters[i];
      }
    }
    return chapters[0];
  }, [chapters, currentTime]);

  const activeChapterIndex = chapters.findIndex((c) => c.id === activeChapter.id);

  // Reset playback cleanly when switching weeks
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    spokenChapterIdRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [week.weekNumber]);

  // Jump to chapter matching newly clicked skill tab if user isn't already in that chapter
  useEffect(() => {
    const match = chapters.find((c) => c.skillKey === activeSkill);
    if (match && activeChapter.skillKey !== activeSkill) {
      setCurrentTime(match.startSec);
      spokenChapterIdRef.current = null;
    }
  }, [activeSkill, chapters, activeChapter.skillKey]);

  // Load English speechSynthesis voices if available
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis
        .getVoices()
        .filter((v) => v.lang.toLowerCase().startsWith('en'));
      setEnglishVoices(voices);
      if (voices.length > 0 && !selectedVoiceName) {
        const preferred =
          voices.find((v) => v.lang === 'en-GB') ??
          voices.find((v) => v.lang === 'en-US') ??
          voices[0];
        setSelectedVoiceName(preferred.name);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [selectedVoiceName]);

  // Speak chapter script via Web Speech API when playing & voiceEnabled
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (!isPlaying || !voiceEnabled) {
      window.speechSynthesis.cancel();
      spokenChapterIdRef.current = null;
      return;
    }

    if (spokenChapterIdRef.current !== activeChapter.id) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(activeChapter.coachScript);
      utterance.lang = 'en-GB';
      utterance.rate = playbackRate;
      const chosen = englishVoices.find((v) => v.name === selectedVoiceName);
      if (chosen) {
        utterance.voice = chosen;
      }
      window.speechSynthesis.speak(utterance);
      spokenChapterIdRef.current = activeChapter.id;
    }
  }, [
    isPlaying,
    voiceEnabled,
    activeChapter.id,
    activeChapter.coachScript,
    playbackRate,
    englishVoices,
    selectedVoiceName,
  ]);

  // Playback timer loop
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastFrameRef.current = 0;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === 0) {
        lastFrameRef.current = now;
      }
      const deltaSec = ((now - lastFrameRef.current) / 1000) * playbackRate;
      lastFrameRef.current = now;

      setCurrentTime((prev) => {
        const next = prev + deltaSec;
        if (next >= totalDuration) {
          setIsPlaying(false);
          onMarkChapterWatched(chapters[chapters.length - 1].id);
          return totalDuration;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, playbackRate, totalDuration, chapters, onMarkChapterWatched]);

  // Automatically mark a chapter watched once > 65% through it
  useEffect(() => {
    const chapterElapsed = currentTime - activeChapter.startSec;
    if (
      isPlaying &&
      chapterElapsed >= activeChapter.durationSec * 0.65 &&
      !watchedChapterIds.includes(activeChapter.id)
    ) {
      onMarkChapterWatched(activeChapter.id);
    }
  }, [
    currentTime,
    isPlaying,
    activeChapter,
    watchedChapterIds,
    onMarkChapterWatched,
  ]);

  // Render live 16:9 Stage Director Canvas animations
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = 960;
    const height = 540;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }
    ctx.save();
    ctx.scale(dpr, dpr);

    // Stage obsidian background + subtle proscenium floor perspective
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#090d16');
    bgGrad.addColorStop(0.62, '#0f172a');
    bgGrad.addColorStop(1, '#182236');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle overhead Fresnel spotlight cone
    const spotGrad = ctx.createRadialGradient(width / 2, 110, 20, width / 2, 270, 390);
    spotGrad.addColorStop(0, 'rgba(254, 240, 212, 0.14)');
    spotGrad.addColorStop(0.55, 'rgba(185, 28, 28, 0.05)');
    spotGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = spotGrad;
    ctx.fillRect(0, 0, width, height);

    const chapterProgress = Math.min(
      1,
      Math.max(0, (currentTime - activeChapter.startSec) / activeChapter.durationSec)
    );
    const pulsePhase = currentTime * 2.2;

    // Top studio corner label
    ctx.fillStyle = 'rgba(248, 250, 252, 0.65)';
    ctx.font = '500 12px "IBM Plex Mono", monospace';
    ctx.fillText(
      `WEEK ${String(week.weekNumber).padStart(2, '0')} · ${SKILL_MAP[activeChapter.skillKey].label.toUpperCase()}`,
      36,
      40
    );

    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 24px "Fraunces", Georgia, serif';
    ctx.fillText(activeChapter.title, 36, 74);

    // Draw mode-specific theatrical visualization
    const mode = activeChapter.visualMode;

    if (mode === 'breath-wave') {
      const cx = width / 2;
      const cy = height / 2 + 12;
      // 4s inhale, 2s suspend, 8s exhale cycle (14s)
      const cycle = currentTime % 14;
      let expansion = 0.35;
      let phaseLabel = 'INHALE (4s) — Expand Lower Ribs';
      if (cycle < 4) {
        expansion = 0.35 + (cycle / 4) * 0.65;
        phaseLabel = 'INHALE (4s) — Lateral Rib Expansion';
      } else if (cycle < 6) {
        expansion = 1.0;
        phaseLabel = 'SUSPEND (2s) — Open Throat, Relaxed Jaw';
      } else {
        expansion = 1.0 - ((cycle - 6) / 8) * 0.65;
        phaseLabel = 'EXHALE (8s) — Steady Diaphragmatic Support';
      }

      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (56 + r * 34) * expansion + 24, 0, Math.PI * 2);
        ctx.strokeStyle =
          r === 0
            ? 'rgba(220, 38, 38, 0.85)'
            : `rgba(148, 163, 184, ${0.42 - r * 0.1})`;
        ctx.lineWidth = r === 0 ? 3 : 1.5;
        ctx.stroke();
      }

      // Waveform baseline
      ctx.beginPath();
      for (let x = 140; x <= width - 140; x += 4) {
        const norm = (x - 140) / (width - 280);
        const env = Math.sin(norm * Math.PI);
        const y =
          cy +
          Math.sin(norm * 14 - pulsePhase * 1.8) * (14 + 34 * expansion) * env;
        if (x === 140) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(phaseLabel, cx, cy + 148);
      ctx.textAlign = 'left';
    } else if (mode === 'resonance-bars') {
      const chambers = [
        { name: 'CHEST RESONANCE (Authority)', freq: 1.4, color: '#dc2626' },
        { name: 'MASK / HARD PALATE (Projection)', freq: 2.3, color: '#38bdf8' },
        { name: 'HEAD RESONANCE (Clarity)', freq: 3.1, color: '#34d399' },
      ];
      const startX = 160;
      const barWidth = 175;
      const gap = 58;
      const baseY = 395;

      chambers.forEach((ch, idx) => {
        const bx = startX + idx * (barWidth + gap);
        const level =
          0.42 + 0.45 * Math.abs(Math.sin(pulsePhase * ch.freq + idx * 1.1));
        const bh = 210 * level;

        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(bx, baseY - 210, barWidth, 210);

        ctx.fillStyle = ch.color;
        ctx.fillRect(bx, baseY - bh, barWidth, bh);

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '500 11px "IBM Plex Mono", monospace';
        ctx.fillText(ch.name, bx, baseY + 24);
      });
    } else if (mode === 'stage-blocking') {
      const sx = 180;
      const sy = 120;
      const sw = 600;
      const sh = 310;

      // 9-Zone Stage Floor Grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx, sy, sw, sh);
      for (let i = 1; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(sx + (sw / 3) * i, sy);
        ctx.lineTo(sx + (sw / 3) * i, sy + sh);
        ctx.moveTo(sx, sy + (sh / 3) * i);
        ctx.lineTo(sx + sw, sy + (sh / 3) * i);
        ctx.stroke();
      }

      const zoneNames = [
        ['USR', 'USC', 'USL'],
        ['SR', 'CS', 'SL'],
        ['DSR', 'DSC', 'DSL'],
      ];
      ctx.fillStyle = 'rgba(148, 163, 184, 0.5)';
      ctx.font = '500 11px "IBM Plex Mono", monospace';
      zoneNames.forEach((row, r) =>
        row.forEach((label, c) => {
          ctx.fillText(label, sx + c * (sw / 3) + 12, sy + r * (sh / 3) + 22);
        })
      );

      ctx.fillStyle = 'rgba(248, 250, 252, 0.6)';
      ctx.textAlign = 'center';
      ctx.fillText('AUDIENCE / HOUSE', sx + sw / 2, sy + sh + 26);
      ctx.textAlign = 'left';

      // Blocking path & animated actor marker
      const pts = activeChapter.stagePoints.map((p) => ({
        label: p.label,
        px: sx + p.x * sw,
        py: sy + p.y * sh,
      }));

      if (pts.length > 1) {
        ctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        });
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = '#f87171';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.px, p.py, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(p.label, p.px + 12, p.py + 4);
      });

      // Interpolate live actor position along path
      if (pts.length > 0) {
        const segFloat = chapterProgress * Math.max(1, pts.length - 1);
        const segIdx = Math.min(pts.length - 1, Math.floor(segFloat));
        const nextIdx = Math.min(pts.length - 1, segIdx + 1);
        const t = segFloat - segIdx;
        const ax = pts[segIdx].px + (pts[nextIdx].px - pts[segIdx].px) * t;
        const ay = pts[segIdx].py + (pts[nextIdx].py - pts[segIdx].py) * t;

        ctx.beginPath();
        ctx.arc(ax, ay, 16, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(220, 38, 38, 0.25)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(ax, ay, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#dc2626';
        ctx.fill();
      }
    } else if (mode === 'subtext-beats') {
      const leftX = 150;
      const rightX = width - 150;
      const midY = 275;

      // Tension arc between Actor Objective and Partner Target
      ctx.beginPath();
      ctx.moveTo(leftX, midY);
      ctx.quadraticCurveTo(
        width / 2,
        midY - 120 - Math.sin(pulsePhase) * 28,
        rightX,
        midY
      );
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Obstacle barrier in center
      const obsX = width / 2;
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(obsX, midY - 135);
      ctx.lineTo(obsX, midY + 95);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '500 12px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('OBSTACLE / HIDDEN STAKES', obsX, midY + 122);

      activeChapter.stagePoints.forEach((pt, idx) => {
        const px = 150 + pt.x * (width - 300);
        const py = midY;
        ctx.beginPath();
        ctx.arc(px, py, 20, 0, Math.PI * 2);
        ctx.fillStyle = idx === 1 ? '#1e293b' : '#b91c1c';
        ctx.fill();
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(pt.label, px, py + 42);
      });
      ctx.textAlign = 'left';
    } else if (mode === 'ensemble-circle') {
      const cx = width / 2;
      const cy = 275;
      const radius = 128;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const pts = activeChapter.stagePoints;
      pts.forEach((pt, idx) => {
        const px = 180 + pt.x * (width - 360);
        const py = 125 + pt.y * 280;
        const nextPt = pts[(idx + 1) % pts.length];
        const nx = 180 + nextPt.x * (width - 360);
        const ny = 125 + nextPt.y * 280;

        // Impulse exchange pulse
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(nx, ny);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        const t = (pulsePhase * 0.45 + idx * 0.33) % 1;
        const pulseX = px + (nx - px) * t;
        const pulseY = py + (ny - py) * t;
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pt.label, px, py + 34);
      });
      ctx.textAlign = 'left';
    } else {
      // script-scoring mode
      const pageX = 160;
      const pageY = 115;
      const pageW = width - 320;
      const pageH = 310;

      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(pageX, pageY, pageW, pageH);

      ctx.fillStyle = '#0f172a';
      ctx.font = '600 15px "Fraunces", Georgia, serif';
      ctx.fillText(week.monologue.title, pageX + 28, pageY + 38);

      week.monologue.lines.forEach((line, idx) => {
        const ly = pageY + 84 + idx * 72;
        const activeBeat = Math.min(2, Math.floor(chapterProgress * 3)) === idx;
        ctx.fillStyle = activeBeat ? '#b91c1c' : '#64748b';
        ctx.font = '600 11px "IBM Plex Mono", monospace';
        ctx.fillText(line.cue ?? `BEAT ${idx + 1}`, pageX + 28, ly - 16);

        ctx.fillStyle = activeBeat ? '#0f172a' : '#475569';
        ctx.font = activeBeat
          ? '600 15px "Plus Jakarta Sans", sans-serif'
          : '400 14px "Plus Jakarta Sans", sans-serif';
        const clipped =
          line.text.length > 68 ? `${line.text.slice(0, 68)}...` : line.text;
        ctx.fillText(clipped, pageX + 28, ly + 8);

        if (activeBeat) {
          ctx.fillStyle = 'rgba(185, 28, 28, 0.12)';
          ctx.fillRect(pageX + 20, ly - 32, pageW - 40, 54);
        }
      });
    }

    // Bottom Key Cue Pill-free Bar inside Stage
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(36, height - 48, width - 72, 32);
    ctx.fillStyle = '#fca5a5';
    ctx.font = '500 12px "IBM Plex Mono", monospace';
    ctx.fillText(`CUE: ${activeChapter.keyCue}`, 48, height - 28);

    ctx.restore();
  }, [week, activeChapter, currentTime]);

  const jumpToChapter = (chapter: VideoChapter) => {
    setCurrentTime(chapter.startSec);
    onSelectSkill(chapter.skillKey);
    spokenChapterIdRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleTogglePlay = () => {
    if (currentTime >= totalDuration) {
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleStepChapter = (direction: -1 | 1) => {
    const targetIdx = Math.max(
      0,
      Math.min(chapters.length - 1, activeChapterIndex + direction)
    );
    jumpToChapter(chapters[targetIdx]);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    spokenChapterIdRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  return (
    <div className="space-y-4">
      {/* 16:9 Stage Tutorial Viewport */}
      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        <div className="relative aspect-video w-full">
          <canvas
            ref={canvasRef}
            className="h-full w-full block"
            aria-label={`Interactive stage tutorial video for Week ${week.weekNumber}: ${activeChapter.title}`}
          />

          {/* Synchronized English Coaching Subtitles */}
          {captionsEnabled && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-6 pb-5 pt-12">
              <p className="mx-auto max-w-3xl text-center text-sm md:text-base font-medium leading-relaxed text-white">
                {activeChapter.coachScript}
              </p>
            </div>
          )}
        </div>

        {/* Scrubber & Chapter Markers */}
        <div className="border-t border-slate-800 bg-slate-900 px-4 pt-3 pb-3.5 text-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-300 tabular-nums w-12">
              {formatTimecode(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={totalDuration}
              step={0.5}
              value={currentTime}
              onChange={handleScrub}
              aria-label="Tutorial timeline position"
              className="h-1.5 w-full cursor-pointer accent-red-600"
            />
            <span className="font-mono text-xs text-slate-400 tabular-nums w-12 text-right">
              {formatTimecode(totalDuration)}
            </span>
          </div>

          {/* Transport Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause Tutorial
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    {currentTime > 0 && currentTime < totalDuration
                      ? 'Resume Tutorial'
                      : 'Play Tutorial'}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleStepChapter(-1)}
                disabled={activeChapterIndex === 0}
                aria-label="Previous chapter"
                className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStepChapter(1)}
                disabled={activeChapterIndex === chapters.length - 1}
                aria-label="Next chapter"
                className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentTime(0);
                }}
                aria-label="Restart tutorial"
                className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {englishVoices.length > 0 && (
                <select
                  aria-label="Coach English voice"
                  value={selectedVoiceName}
                  onChange={(e) => {
                    setSelectedVoiceName(e.target.value);
                    spokenChapterIdRef.current = null;
                  }}
                  className="max-w-[170px] truncate rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-slate-200 focus-visible:outline-2 focus-visible:outline-red-600"
                >
                  {englishVoices.slice(0, 8).map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              )}

              <div className="inline-flex items-center rounded-md border border-slate-700 bg-slate-800 p-0.5">
                {([0.75, 1, 1.25] as const).map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => {
                      onChangePlaybackRate(rate);
                      spokenChapterIdRef.current = null;
                    }}
                    className={`rounded px-2 py-1 font-mono text-xs tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                      playbackRate === rate
                        ? 'bg-slate-100 text-slate-900 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onToggleCaptions}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  captionsEnabled
                    ? 'border-slate-500 bg-slate-800 text-white'
                    : 'border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                Captions
              </button>

              <button
                type="button"
                onClick={onToggleVoice}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  voiceEnabled
                    ? 'border-slate-500 bg-slate-800 text-white'
                    : 'border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                {voiceEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                Coach Voice
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Chapter Interactive Playlist Synced to Theatre Competencies */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Tutorial Chapters · All 5 Competencies
          </h3>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {chapters.filter((c) => watchedChapterIds.includes(c.id)).length}/{chapters.length}{' '}
            watched
          </span>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {chapters.map((ch) => {
            const isActive = ch.id === activeChapter.id;
            const isWatched = watchedChapterIds.includes(ch.id);
            const skillMeta = SKILL_MAP[ch.skillKey];

            return (
              <div
                key={ch.id}
                className={`flex items-center justify-between gap-3 py-2.5 px-2 rounded-lg transition-colors ${
                  isActive ? 'bg-slate-50' : 'hover:bg-slate-50/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => jumpToChapter(ch)}
                  className="flex flex-1 items-center gap-3 text-left cursor-pointer"
                >
                  <span className="font-mono text-xs text-slate-500 tabular-nums w-11 shrink-0">
                    {formatTimecode(ch.startSec)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm truncate ${
                        isActive ? 'font-semibold text-red-700' : 'font-medium text-slate-900'
                      }`}
                    >
                      {ch.title}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {skillMeta.label} · {ch.durationSec}s
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onMarkChapterWatched(ch.id)}
                  title={isWatched ? 'Chapter watched' : 'Mark chapter watched'}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    isWatched
                      ? 'text-emerald-700 bg-emerald-50'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isWatched ? 'Watched' : 'Mark Watched'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
