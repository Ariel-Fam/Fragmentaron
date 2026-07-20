"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  ListTree,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Square,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { storyChapters, type StoryChapter } from "@/data/story";
import { FragmentaronMark, OrbitGlyph, ShardField } from "@/components/symbols";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function goToChapter(id: string) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

function ThemeButton({ compact = false }: { compact?: boolean }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // Theme storage is browser-only; defer it until after React hydrates the server markup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  const dark = !mounted || resolvedTheme === "dark";
  const nextTheme = !mounted
    ? "dark"
    : theme === "dark"
      ? "light"
      : theme === "light"
        ? "system"
        : "dark";
  return (
    <button
      className="icon-button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Use ${nextTheme} theme`}
    >
      {dark ? <Sun size={15} /> : <Moon size={15} />}
      {!compact && <span>Theme</span>}
    </button>
  );
}

function ChapterVisual({ chapter }: { chapter: StoryChapter }) {
  if (chapter.visualMode === "void") {
    return (
      <div className="threshold-glyph">
        <OrbitGlyph />
        <FragmentaronMark />
      </div>
    );
  }
  if (chapter.visualMode === "archive" && !chapter.image) {
    return (
      <div className="archive-visual" aria-hidden="true">
        <OrbitGlyph />
        <span>∞</span>
        <small>EVERY TRUTH / ALREADY PRESENT</small>
      </div>
    );
  }
  if (chapter.visualMode === "protocol") {
    return (
      <div className="protocol-visual" aria-hidden="true">
        <span>KNOWN</span>
        <i />
        <span>UNKNOWN</span>
        <small>VOLUNTARY MEMORY SEVERANCE</small>
      </div>
    );
  }
  if (chapter.visualMode === "mirror") {
    return (
      <div className="mirror-visual" aria-hidden="true">
        <FragmentaronMark />
        <FragmentaronMark />
        <div className="reflection-axis" />
      </div>
    );
  }
  if (chapter.visualMode === "laboratory") {
    return (
      <div className="laboratory-visual consciousness-grid" aria-hidden="true">
        <OrbitGlyph />
        <span>EXPERIENCE</span>
        <small>THE ONLY UNRESOLVED VARIABLE</small>
      </div>
    );
  }
  if (!chapter.image) return null;
  return (
    <figure className="chapter-image" data-depth>
      <Image
        src={chapter.image}
        alt={chapter.alt ?? ""}
        fill
        sizes="(max-width: 800px) 100vw, 62vw"
        priority={chapter.number === "01"}
      />
      <figcaption>
        <span>OBSERVATION {chapter.number}</span>
        <span>43.0921° / −81.1824°</span>
      </figcaption>
    </figure>
  );
}

function ChapterSection({ chapter }: { chapter: StoryChapter }) {
  const isThreshold = chapter.number === "00";
  const isFinal = chapter.number === "17";
  return (
    <section
      id={chapter.id}
      data-section={chapter.id}
      data-chapter={chapter.number}
      data-mode={chapter.visualMode}
      aria-labelledby={`${chapter.id}-title`}
      className={`story-section ${isThreshold ? "threshold" : ""} ${isFinal ? "final-whisper" : ""}`}
    >
      {chapter.visualMode === "fracture" && <ShardField />}
      <div className="chapter-inner">
        <header className="chapter-heading" data-reveal>
          <div className="chapter-meta">
            <span>{chapter.number}</span>
            <span>{chapter.eyebrow}</span>
          </div>
          {isThreshold ? (
            <>
              <ChapterVisual chapter={chapter} />
              <p className="threshold-kicker">THE FIRST CONSCIOUSNESS</p>
              <h1 id={`${chapter.id}-title`}>
                FRAGMEN
                <br />
                TARON
              </h1>
            </>
          ) : (
            <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
          )}
        </header>

        {!isThreshold && chapter.visualMode !== "typography" && (
          <ChapterVisual chapter={chapter} />
        )}

        <div
          className={`narrative ${chapter.visualMode === "typography" ? "typography-narrative" : ""}`}
          data-reveal
        >
          {isThreshold ? (
            <>
              <p>{chapter.paragraphs[2]}</p>
              <button
                className="enter-button"
                onClick={() => goToChapter("before-time")}
              >
                Enter the account <span>↓</span>
              </button>
            </>
          ) : (
            chapter.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === chapter.paragraphs.length - 1 ? "last-line" : ""
                }
              >
                {paragraph}
              </p>
            ))
          )}
          {isFinal && (
            <button
              className="restart-button"
              onClick={() => goToChapter("threshold")}
            >
              <RotateCcw size={15} /> Begin again
            </button>
          )}
        </div>

        {chapter.visualMode === "catalogue" && (
          <div className="catalogue-track" aria-hidden="true">
            {[
              "STAR",
              "WORLD",
              "OCEAN",
              "CREATURE",
              "CIVILIZATION",
              "HEARTBEAT",
            ].map((item, index) => (
              <div className="catalogue-card" key={item}>
                <span>0{index + 1}</span>
                <FragmentaronMark />
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

type NavigationProps = {
  activeIndex: number;
  motionEnabled: boolean;
  setMotionEnabled: (value: boolean) => void;
  openIndex: () => void;
};

function TopNavigation({
  activeIndex,
  motionEnabled,
  setMotionEnabled,
  openIndex,
}: NavigationProps) {
  return (
    <nav className="top-nav" aria-label="Experience controls">
      <button
        className="brand"
        onClick={() => goToChapter("threshold")}
        aria-label="Return to beginning"
      >
        <FragmentaronMark /> <span>FRAGMENTARON / 0001</span>
      </button>
      <span className="active-title">{storyChapters[activeIndex].title}</span>
      <div className="nav-actions">
        <ThemeButton />
        <button
          className="icon-button desktop-control"
          onClick={() => setMotionEnabled(!motionEnabled)}
          aria-pressed={!motionEnabled}
          aria-label={`${motionEnabled ? "Reduce" : "Enable"} motion`}
        >
          {motionEnabled ? <Pause size={15} /> : <Play size={15} />}
          <span>Motion</span>
        </button>
        <button
          className="icon-button"
          onClick={openIndex}
          aria-haspopup="dialog"
        >
          <ListTree size={15} />
          <span>Index</span>
        </button>
      </div>
    </nav>
  );
}

function ChapterRail({ activeIndex }: { activeIndex: number }) {
  return (
    <nav className="chapter-rail" aria-label="Chapter timeline">
      {storyChapters.slice(1, -1).map((chapter, index) => (
        <button
          key={chapter.id}
          className={activeIndex === index + 1 ? "active" : ""}
          onClick={() => goToChapter(chapter.id)}
          aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
        >
          <span>{chapter.number}</span>
          <i />
          <em>{chapter.shortTitle}</em>
        </button>
      ))}
    </nav>
  );
}

function ChapterIndex({
  open,
  close,
  activeIndex,
}: {
  open: boolean;
  close: () => void;
  activeIndex: number;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "Tab") {
        const focusable = Array.from(
          panelRef.current?.querySelectorAll<HTMLElement>(
            "button, [href], [tabindex]:not([tabindex='-1'])",
          ) ?? [],
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      returnFocusRef.current?.focus();
    };
  }, [open, close]);
  if (!open) return null;
  return (
    <div
      className="index-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="index-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="index-panel" ref={panelRef}>
        <header>
          <div>
            <span className="interface-label">CONSCIOUSNESS RECORD</span>
            <h2 id="index-title">Chapter index</h2>
          </div>
          <button
            ref={closeRef}
            className="icon-button"
            onClick={close}
            aria-label="Close chapter index"
          >
            <X />
          </button>
        </header>
        <div className="index-grid">
          {storyChapters.map((chapter, index) => (
            <button
              key={chapter.id}
              className={activeIndex === index ? "active" : ""}
              onClick={() => {
                close();
                goToChapter(chapter.id);
              }}
            >
              <span>{chapter.number}</span>
              <strong>{chapter.title}</strong>
              <small>{chapter.eyebrow}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExperienceDock({
  activeIndex,
  motionEnabled,
  setMotionEnabled,
  openIndex,
}: NavigationProps) {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "00:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      void audioRef.current.play();
      setPlaying(true);
    } else {
      audioRef.current.pause();
      setPlaying(false);
    }
  };

  const stopPlayback = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setCurrentTime(0);
    setPlaying(false);
  };

  const toggleAudioPlayer = () => {
    if (audioEnabled) stopPlayback();
    setAudioEnabled(!audioEnabled);
  };

  const scrubPlayback = (value: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  };

  return (
    <div className="experience-dock" aria-label="Chapter controls">
      <audio
        ref={audioRef}
        src="/fragmentaronRebalanced.wav"
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={(event) => {
          event.currentTarget.currentTime = 0;
          setPlaying(false);
          setCurrentTime(0);
        }}
      />
      {audioEnabled && (
        <div
          className="audio-player"
          role="group"
          aria-label="Full experience narration player"
        >
          <div className="audio-player-heading">
            <div>
              <span>NARRATION / FULL EXPERIENCE</span>
              <strong>Mrs Novella Voice</strong>
            </div>
            <button
              onClick={toggleAudioPlayer}
              aria-label="Turn off narration player"
            >
              <X />
            </button>
          </div>
          <div className="audio-player-controls">
            <button
              onClick={togglePlayback}
              aria-label={playing ? "Pause narration" : "Play narration"}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button onClick={stopPlayback} aria-label="Stop narration">
              <Square />
            </button>
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={(event) => scrubPlayback(Number(event.target.value))}
              aria-label="Narration playback position"
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
              style={
                {
                  "--audio-progress": `${duration ? (currentTime / duration) * 100 : 0}%`,
                } as React.CSSProperties
              }
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      )}
      <button
        className="dock-direction"
        disabled={activeIndex === 0}
        onClick={() =>
          goToChapter(storyChapters[Math.max(0, activeIndex - 1)].id)
        }
        aria-label="Previous chapter"
      >
        <ChevronLeft />
      </button>
      <button
        className="dock-chapter"
        onClick={openIndex}
        aria-label="Open chapter index"
      >
        <span>{storyChapters[activeIndex].number}</span>
        <small>/ 17</small>
      </button>
      <button
        className="dock-direction"
        disabled={activeIndex === storyChapters.length - 1}
        onClick={() =>
          goToChapter(
            storyChapters[Math.min(storyChapters.length - 1, activeIndex + 1)]
              .id,
          )
        }
        aria-label="Next chapter"
      >
        <ChevronRight />
      </button>
      <i />
      <button
        className={`dock-icon ${audioEnabled ? "active" : ""}`}
        onClick={toggleAudioPlayer}
        aria-expanded={audioEnabled}
        aria-label={`${audioEnabled ? "Turn off" : "Turn on"} narration player`}
      >
        {audioEnabled ? <Volume2 /> : <VolumeX />}
      </button>
      <button
        className="dock-icon motion-control"
        onClick={() => setMotionEnabled(!motionEnabled)}
        aria-label={`${motionEnabled ? "Pause" : "Resume"} ambient motion`}
      >
        {motionEnabled ? <Pause /> : <Play />}
      </button>
      <ThemeButton compact />
    </div>
  );
}

export default function FragmentaronExperience() {
  const root = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [motionEnabled, setMotionEnabledState] = useState(true);
  const [indexOpen, setIndexOpen] = useState(false);

  const setMotionEnabled = (value: boolean) => {
    setMotionEnabledState(value);
    localStorage.setItem("fragmentaron-motion", String(value));
  };

  useEffect(() => {
    const stored = localStorage.getItem("fragmentaron-motion");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const frame = requestAnimationFrame(() =>
      setMotionEnabledState(stored === null ? !reduced : stored === "true"),
    );
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = sections.indexOf(visible.target as HTMLElement);
        if (index >= 0) {
          setActiveIndex(index);
          history.replaceState(null, "", `#${sections[index].id}`);
        }
      },
      { rootMargin: "-30% 0px -45%", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(max > 0 ? scrollY / max : 0),
      );
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      if (
        !motionEnabled ||
        matchMedia("(max-width: 800px), (prefers-reduced-motion: reduce)")
          .matches
      )
        return;
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            duration: 1.05,
            scrollTrigger: { trigger: element, start: "top 84%" },
          },
        );
      });
      const fractureSection = document.querySelector<HTMLElement>(
        ".story-section[data-mode='fracture']",
      );
      const fractureImage =
        fractureSection?.querySelector<HTMLElement>(".chapter-image");
      if (fractureSection && fractureImage) {
        gsap.to(fractureImage, {
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: fractureSection,
            start: "top top",
            end: "+=85%",
            pin: fractureSection,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });
      }
      gsap.utils
        .toArray<HTMLElement>(
          ".story-section[data-mode='library'], .story-section[data-mode='remembrance'], .story-section[data-mode='return']",
        )
        .forEach((section) => {
          const image = section.querySelector<HTMLElement>(".chapter-image");
          if (!image) return;
          gsap.fromTo(
            image,
            { scale: 1.01 },
            {
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        });
      const track = document.querySelector<HTMLElement>(".catalogue-track");
      if (track)
        gsap.to(track, {
          x: () => Math.min(0, innerWidth - track.scrollWidth - 80),
          ease: "none",
          scrollTrigger: {
            trigger: "#the-many",
            start: "center center",
            end: () => `+=${track.scrollWidth * 0.55}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      gsap.to(".shard-field i", {
        x: (i) => ((i % 6) - 2.5) * 45,
        y: (i) => (Math.floor(i / 6) - 1.5) * 70,
        rotation: (i) => i * 17,
        stagger: 0.02,
        scrollTrigger: {
          trigger: "#shattering",
          start: "top 70%",
          end: "bottom 20%",
          scrub: 1,
        },
      });
    },
    { scope: root, dependencies: [motionEnabled], revertOnUpdate: true },
  );

  return (
    <main
      ref={root}
      id="main-content"
      className={activeIndex === storyChapters.length - 1 ? "at-final" : ""}
    >
      <a className="skip-link" href="#before-time">
        Skip to the story
      </a>
      <TopNavigation
        activeIndex={activeIndex}
        motionEnabled={motionEnabled}
        setMotionEnabled={setMotionEnabled}
        openIndex={() => setIndexOpen(true)}
      />
      <ChapterRail activeIndex={activeIndex} />
      <div className="progress-track" aria-hidden="true">
        <i />
      </div>
      <p className="sr-only" aria-live="polite">
        Chapter {storyChapters[activeIndex].number}:{" "}
        {storyChapters[activeIndex].title}
      </p>
      {storyChapters.map((chapter) => (
        <ChapterSection key={chapter.id} chapter={chapter} />
      ))}
      <ExperienceDock
        activeIndex={activeIndex}
        motionEnabled={motionEnabled}
        setMotionEnabled={setMotionEnabled}
        openIndex={() => setIndexOpen(true)}
      />
      <ChapterIndex
        open={indexOpen}
        close={() => setIndexOpen(false)}
        activeIndex={activeIndex}
      />
    </main>
  );
}
