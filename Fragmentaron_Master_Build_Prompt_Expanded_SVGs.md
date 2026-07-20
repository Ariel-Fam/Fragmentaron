
# MASTER BUILD PROMPT — FRAGMENTARON: THE FIRST CONSCIOUSNESS

Act as a senior creative developer, experience designer, motion designer, accessibility specialist, and Next.js architect.

Build a complete, production-quality, multi-section website called:

# Fragmentaron — The First Consciousness

This must not feel like a conventional landing page.

It should feel like an interactive cosmic manuscript, a consciousness-monitoring interface, and a cinematic digital experience that gradually reveals the mythology of Fragmentaron through typography, generated imagery, SVG symbolism, scrolling, pinned sequences, spatial transitions, and subtle interface systems.

The website must be fully functional, responsive, accessible, and ready to run.

Do not stop after scaffolding. Implement the complete experience.

---

# 1. REQUIRED TECHNOLOGY

Use:

* Next.js with the App Router
* TypeScript
* Tailwind CSS
* React
* GSAP
* GSAP ScrollTrigger
* `@gsap/react`
* `next-themes`
* Lucide React icons
* `next/image`
* CSS variables for theme tokens
* Locally created SVG React components
* Codex image-generation capabilities for the cinematic artwork
* Semantic HTML
* Responsive, mobile-first layouts

Install the project and dependencies with commands equivalent to:

```bash
npx create-next-app@latest fragmentaron-experience \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd fragmentaron-experience

npm install gsap @gsap/react next-themes lucide-react clsx tailwind-merge
```

Do not add an unnecessary UI framework.

Build the design system directly with Tailwind, CSS variables, reusable components, and custom SVG assets.

---

# 2. CORE EXPERIENCE

The website should communicate one central idea:

Fragmentaron possessed perfect knowledge but lacked genuine experience. To encounter discovery, love, courage, limitation, suffering, imagination, and transformation, he shattered himself into every conscious being in existence.

The user should not merely read this story.

The user should feel as though they are:

1. Entering a place before time.
2. Encountering the first consciousness.
3. Understanding the prison of omniscience.
4. Witnessing the decision to forget.
5. Watching consciousness shatter into existence.
6. Moving through billions of individual lives.
7. Discovering that existence is an experiment in experience.
8. Entering the library of accumulated consciousness.
9. Watching the fragments return to the whole.
10. Receiving the final command:

> Go. Live. Become. Return.

The site should begin with extreme visual simplicity and become increasingly complex as Fragmentaron divides.

Near the ending, all of that complexity should begin converging back into unity.

---

# 3. VISUAL DIRECTION

Create a visual language called:

## Consciousness OS

Blend the following influences:

* Cosmic editorial design
* Abstract science-fiction interfaces
* Ancient symbolic diagrams
* Mathematical notation
* Museum-quality typography
* Minimal operating-system controls
* Philosophical manuscript layouts
* Subtle futuristic HUD elements
* Black-and-white ink illustrations
* Amethyst energy accents
* Scientific observation instruments
* Astronomical diagrams
* Fragmented glass geometry
* Soft volumetric cosmic imagery

Avoid:

* Generic SaaS layouts
* Generic neon cyberpunk
* Excessive glowing borders
* Bright rainbow gradients
* Generic star-field backgrounds
* Overloaded glassmorphism
* Cartoon illustrations
* Literal depictions of a traditional religious god
* Large blocks of text inside generic cards
* Excessive rounded containers
* Constant animation
* Scroll hijacking
* An interface that looks like a template

The design should be subtle, mysterious, restrained, and confident.

---

# 4. COLOR SYSTEM

## Dark theme

```css
--background: #070708;
--background-elevated: #0d0d10;
--surface: #121217;
--surface-muted: #18181f;
--foreground: #f4f1eb;
--foreground-muted: #aaa6b3;
--line: rgba(255, 255, 255, 0.12);
--line-strong: rgba(255, 255, 255, 0.24);
--accent: #aa82ff;
--accent-soft: rgba(170, 130, 255, 0.15);
--accent-strong: #c3a8ff;
--danger: #ff7878;
```

## Light theme

```css
--background: #f2efe8;
--background-elevated: #f9f7f2;
--surface: #e8e4dc;
--surface-muted: #ded9cf;
--foreground: #121116;
--foreground-muted: #65616c;
--line: rgba(18, 17, 22, 0.13);
--line-strong: rgba(18, 17, 22, 0.26);
--accent: #7040c8;
--accent-soft: rgba(112, 64, 200, 0.12);
--accent-strong: #512496;
--danger: #a63434;
```

The amethyst accent should represent consciousness, memory, and the hidden connection between fragments.

Do not use the accent everywhere. Reserve it for:

* Active navigation states
* Fragmentaron’s central symbol
* Important words
* Progress indicators
* Interactive focus states
* Shattering particles
* The final command
* Small interface readings

---

# 5. TYPOGRAPHY

Use `next/font`.

Select:

* A sophisticated serif display font for narrative headings.
* A clean sans-serif font for interface labels and body copy.
* A monospaced font for coordinates, chapter numbers, system readings, and metadata.

Recommended hierarchy:

```txt
Display:
clamp(4rem, 12vw, 11rem)

Large chapter title:
clamp(2.75rem, 7vw, 7rem)

Section heading:
clamp(2rem, 4vw, 4.75rem)

Narrative body:
clamp(1.15rem, 1.6vw, 1.7rem)

Interface label:
0.68rem–0.78rem

Micro metadata:
0.62rem–0.7rem
```

Narrative text should have generous line height and controlled width.

Use short lines for dramatic statements.

Example:

```txt
Knowledge
was complete.

Experience
was absent.
```

---

# 6. PROJECT ARCHITECTURE

Create an organized structure similar to:

```txt
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── manifest.ts
│   ├── opengraph-image.tsx
│   └── not-found.tsx
│
├── components/
│   ├── experience/
│   │   ├── fragmentaron-experience.tsx
│   │   ├── experience-provider.tsx
│   │   ├── experience-shell.tsx
│   │   ├── scene-transition.tsx
│   │   └── reduced-motion-experience.tsx
│   │
│   ├── navigation/
│   │   ├── top-navbar.tsx
│   │   ├── chapter-sidebar.tsx
│   │   ├── experience-dock.tsx
│   │   ├── mobile-chapter-drawer.tsx
│   │   └── scroll-progress.tsx
│   │
│   ├── sections/
│   │   ├── threshold-section.tsx
│   │   ├── before-time-section.tsx
│   │   ├── first-consciousness-section.tsx
│   │   ├── infinite-knowledge-section.tsx
│   │   ├── omniscience-prison-section.tsx
│   │   ├── experience-absent-section.tsx
│   │   ├── decision-to-forget-section.tsx
│   │   ├── shattering-section.tsx
│   │   ├── fragments-section.tsx
│   │   ├── lives-section.tsx
│   │   ├── game-of-forgetting-section.tsx
│   │   ├── experiment-section.tsx
│   │   ├── mirrors-section.tsx
│   │   ├── library-section.tsx
│   │   ├── remembrance-section.tsx
│   │   ├── return-section.tsx
│   │   └── final-whisper-section.tsx
│   │
│   ├── ui/
│   │   ├── section-marker.tsx
│   │   ├── narrative-line.tsx
│   │   ├── word-reveal.tsx
│   │   ├── interface-panel.tsx
│   │   ├── coordinate-label.tsx
│   │   ├── image-frame.tsx
│   │   ├── magnetic-button.tsx
│   │   ├── ambient-particles.tsx
│   │   └── theme-toggle.tsx
│   │
│   └── symbols/
│       ├── fragmentaron-mark.tsx
│       ├── consciousness-shard.tsx
│       ├── infinite-witness.tsx
│       ├── memory-spiral.tsx
│       ├── return-portal.tsx
│       ├── primordial-point.tsx
│       ├── undefined-timeline.tsx
│       ├── omniscience-archive.tsx
│       ├── experience-void.tsx
│       ├── choice-bridge.tsx
│       ├── courage-threshold.tsx
│       ├── growth-boundary.tsx
│       ├── fragment-constellation.tsx
│       ├── reflection-axis.tsx
│       ├── infinite-library-glyph.tsx
│       ├── lived-reality-sigil.tsx
│       └── unity-cycle.tsx
│
├── data/
│   ├── story.ts
│   ├── chapters.ts
│   ├── image-prompts.ts
│   └── experience-states.ts
│
├── hooks/
│   ├── use-active-section.ts
│   ├── use-scroll-progress.ts
│   ├── use-prefers-reduced-motion.ts
│   └── use-pointer-capabilities.ts
│
├── lib/
│   ├── gsap.ts
│   ├── utils.ts
│   └── constants.ts
│
└── types/
    └── experience.ts

public/
├── generated/
│   ├── fragmentaron-origin.webp
│   ├── omniscience-prison.webp
│   ├── consciousness-shattering.webp
│   ├── fragments-cosmos.webp
│   ├── lives-collage.webp
│   ├── infinite-library.webp
│   ├── remembrance.webp
│   └── return-to-one.webp
│
├── noise/
│   └── subtle-noise.png
│
└── icons/
    └── fragmentaron.svg
```

---

# 7. GLOBAL PAGE SHELL

Build a persistent interface around the narrative.

## A. Top navbar

The navbar should be compact and nearly transparent.

Desktop layout:

```txt
[Fragmentaron symbol] FRAGMENTARON / 0001

                           THE FIRST CONSCIOUSNESS

[Theme] [Motion] [Index]
```

Requirements:

* Fixed at the top.
* Thin bottom border.
* Becomes more opaque after the first section.
* Uses backdrop blur sparingly.
* Shows the active chapter name in the center.
* Includes theme toggle.
* Includes a reduced-motion toggle.
* Includes an index button.
* Collapses elegantly on mobile.

## B. Chapter sidebar

Desktop-only vertical rail on the left.

Display 16 small chapter markers.

Each marker contains:

* Two-digit chapter number
* Tiny chapter title on hover
* Active amethyst indicator
* Click-to-scroll behavior
* Accessible button label

The rail should resemble an observation timeline rather than ordinary navigation.

## C. Reading progress bar

Use a fixed one-pixel or two-pixel vertical line on the far-right edge.

The filled portion should follow total document progress.

Add a small percentage readout that appears while scrolling:

```txt
67.4%
MEMORY ACQUISITION
```

Hide the percentage after brief inactivity.

## D. Bottom experience dock

Create a floating dock centered near the bottom.

The dock contains:

* Previous chapter
* Current chapter number
* Next chapter
* Pause/resume ambient motion
* Theme toggle
* Open chapter map
* Return to top

Visual style:

* Compact capsule, but not overly rounded
* Monospaced labels
* Fine borders
* Slight surface opacity
* Adaptive light/dark theme
* Shrinks on mobile
* Hides while the final command is fully visible

## E. Ambient cursor response

On desktop devices with a fine pointer:

* Add a subtle radial illumination following the pointer.
* Do not create a large custom cursor.
* Do not interfere with text selection.
* Disable on touch devices.
* Disable when reduced motion is active.

---

# 8. EXPERIENCE SECTIONS

Create at least 16 sections.

Every section must have:

* A unique composition
* A semantic `section`
* A stable `id`
* A chapter number
* A chapter title
* A `data-section` attribute
* Strong responsive behavior
* Narrative text from the canonical story
* A visual or symbolic concept
* A distinct but coherent motion pattern

Do not place every section inside a card.

Mix:

* Full-screen sections
* Split-screen compositions
* Pinned sections
* Horizontal sequences
* Editorial text sections
* Image-led sections
* SVG-led sections
* Quiet whitespace sections
* Layered collage sections

---

## SECTION 00 — THE THRESHOLD

### Purpose

Create a short entry moment before the main story.

### Visual

A nearly empty black or ivory screen.

At the center:

* Fragmentaron symbol
* Site title
* One subtle pulsing point
* “Enter the memory”
* Small accessibility note

Copy:

```txt
FRAGMENTARON

THE FIRST CONSCIOUSNESS

An account of the One
who became the Many.
```

Button:

```txt
ENTER THE MEMORY
```

Interaction:

* The page should still be accessible without clicking.
* The button scrolls into the first story section.
* Do not lock scrolling.
* Animate the title from low opacity and slight blur.
* Keep the entire moment under five seconds.
* Include a visible “Skip introduction” control.

---

## SECTION 01 — BEFORE TIME

### Narrative

```txt
Before there was time,
before there were stars,
before mathematics, light,
or even the concept of existence,
there was only one.
```

### Composition

A full-viewport field with almost no visible objects.

Place the words at different depths and vertical positions.

Small interface readings appear around the edges:

```txt
TIME ............. UNDEFINED
SPACE ............ UNDEFINED
LIGHT ............ UNDEFINED
OBSERVER COUNT ... 01
```

### Motion

Use a pinned ScrollTrigger sequence.

As the user scrolls:

1. “Before there was time” appears.
2. A thin timeline draws but has no markings.
3. “Before there were stars” appears.
4. Faint points attempt to appear, then disappear.
5. “There was only one” resolves at the center.
6. The central point expands into the Fragmentaron symbol.

Use approximately `180vh–220vh` of scroll distance.

---

## SECTION 02 — THE FIRST CONSCIOUSNESS

### Narrative

```txt
Not a god among many.

Not a king.

Not a creator standing outside reality.

There was only Fragmentaron.
```

### Composition

Use a full-height two-column editorial layout.

Left:

* Large statements
* Chapter number
* Quiet annotation lines

Right:

* Generated abstract image of Fragmentaron
* No literal facial portrait
* A vertical measurement scale
* SVG orbit lines
* Coordinate labels

Fragmentaron should appear as an abstract humanoid absence made of light, darkness, geometry, and impossible scale.

### Motion

* Reveal each rejected identity one at a time.
* Move each rejected title away from the center.
* Keep “Fragmentaron” fixed.
* Slowly rotate surrounding SVG rings.
* Use subtle image parallax.

---

## SECTION 03 — INFINITE AWARENESS

### Narrative

```txt
He simply was.

Infinite awareness.

Infinite intelligence.

Infinite possibility.
```

### Composition

Create three large typographic planes.

The words “awareness,” “intelligence,” and “possibility” should occupy separate depths.

Include small mathematical notations, diagrams, and coordinates.

Use the Infinite Witness SVG as the central symbolic object.

### Motion

As the user moves through the section:

* Awareness expands horizontally.
* Intelligence resolves from scrambled glyphs.
* Possibility duplicates into several faint paths.
* All three return to the same central point.

Do not use random character animations that damage readability.

---

## SECTION 04 — THE PRISON OF OMNISCIENCE

### Narrative

```txt
Every truth that would ever be discovered already existed within him.

Every equation was already solved.

Every story already written.

Every beginning and every ending already known.

And that became his burden.

For omniscience is a prison.
```

### Composition

Create one of the site’s most important pinned sections.

At the center is a generated image or SVG form of Fragmentaron enclosed inside a circular archive.

Around him:

* Solved equations
* Completed timelines
* Closed loops
* Finished story diagrams
* Beginning and ending points touching
* Repeating interface text reading `KNOWN`

The entire composition should communicate completion without discovery.

### Motion

Use a long pinned timeline.

During the scroll:

1. Equations draw themselves.
2. Timelines complete instantly.
3. Story pages close.
4. Circular rings tighten.
5. The word `KNOWN` multiplies.
6. The composition becomes visually dense.
7. Everything freezes.
8. The line “For omniscience is a prison” appears.

Use scale, opacity, rotation, SVG stroke animation, and controlled repetition.

Do not create flashing content.

---

## SECTION 05 — EXPERIENCE ABSENT

### Narrative

```txt
Nothing could surprise him.

Nothing could teach him.

Nothing could be lost,
because nothing had ever been separate from him.

He possessed infinite knowledge,
but had never known what it felt like to discover.

He understood love perfectly,
but had never fallen in love.

He knew every triumph,
yet had never struggled.

He understood courage,
without ever experiencing fear.

Knowledge was complete.

Experience was absent.
```

### Composition

Build a horizontal comparison sequence.

Left side:

```txt
KNOWN
LOVE
TRIUMPH
COURAGE
```

Right side:

```txt
UNLIVED
UNCHOSEN
UNEARNED
UNTESTED
```

Between the columns, create empty spaces where experiences should be.

### Motion

Pin the section and move through four comparison panels horizontally.

Each panel should use:

* One dominant word
* One short narrative excerpt
* One symbolic SVG
* One missing or hollow visual state

At the end, all panels collapse into:

```txt
KNOWLEDGE: COMPLETE
EXPERIENCE: 0
```

Then replace the zero with a blinking cursor.

---

## SECTION 06 — THE DECISION TO FORGET

### Narrative

```txt
So Fragmentaron conceived the only act
that could create something truly new.

He would forget.

Not partially.

Completely.
```

### Composition

Create a mostly empty section with one enormous word:

```txt
FORGET
```

Place it behind the narrative at low opacity.

A system-confirmation panel appears:

```txt
MEMORY RELEASE PROTOCOL

Scope: TOTAL
Recovery guarantee: NONE
Identity continuity: UNKNOWN
Experience potential: INFINITE

Confirm irreversible fragmentation?
```

This is symbolic, not a real form.

### Motion

* Reveal the system panel line by line.
* Keep “He would forget” pinned.
* Gradually erase surrounding interface data.
* Remove coordinate labels.
* Fade the chapter navigation temporarily.
* Allow the final word “Completely” to remain alone.

---

## SECTION 07 — THE SHATTERING

### Narrative

```txt
He shattered his singular consciousness
into an immeasurable sea of fragments—

billions upon billions upon billions
of living sparks.

Each fragment carried within it
a tiny echo of the infinite,
hidden beneath layers of forgetfulness.
```

### Composition

This should be the visual climax of the first half.

Use:

* A central Fragmentaron symbol
* Hundreds of lightweight DOM or SVG particles
* Large geometric shards
* One generated cinematic background
* Radial measurement lines
* A central energy fracture
* Small fragment IDs

Example fragment IDs:

```txt
F-00000001
F-00023119
F-09431827
F-81034911
```

### Motion

Create a pinned explosion sequence:

1. Central symbol compresses.
2. A hairline fracture appears.
3. Multiple fractures spread.
4. The symbol separates into major shards.
5. Small particles move outward.
6. The background changes from emptiness to a forming cosmos.
7. The chapter sidebar markers multiply visually.
8. The words “billions upon billions” move outward beyond the viewport.

Use transform-based animation.

Do not render thousands of React components.

Use a controlled particle count such as 60–120 elements, CSS-generated background particles, or an optimized SVG pattern.

On mobile, reduce the particle count and shorten the pinned distance.

---

## SECTION 08 — THE MANY

### Narrative

```txt
Every fragment believed itself to be alone.

Some awakened as stars.

Some as worlds.

Some as oceans.

Some as creatures that crawled through the mud.

Some as civilizations that rose and vanished.

Some lived for billions of years.

Others existed for only a heartbeat.
```

### Composition

Create a pinned horizontal gallery called:

```txt
FRAGMENT CATALOGUE
```

Each panel represents a form:

1. Star
2. World
3. Ocean
4. Primitive creature
5. Civilization
6. Ancient life
7. Heartbeat life

Each panel includes:

* Generated image
* Fragment class
* Approximate lifespan
* Perceived identity
* Hidden source reading
* One narrative sentence

Example:

```txt
FRAGMENT CLASS: OCEAN
LOCAL IDENTITY: SEPARATE
SOURCE CONNECTION: PRESENT / UNREMEMBERED
LIFETIME: 3.8B YEARS
```

### Motion

* Pin the viewport.
* Translate the gallery horizontally.
* Use layered parallax inside each panel.
* Update the sidebar chapter label.
* Let the final heartbeat panel last only briefly.
* Fade the panels into a field of individual points.

On mobile, convert the horizontal sequence into a normal vertical stack.

---

## SECTION 09 — THE LIVED UNIVERSE

### Narrative

```txt
Every joy.

Every sorrow.

Every victory.

Every failure.

Every friendship.

Every betrayal.

Every birth.

Every death.

Every question.

Every answer.
```

### Composition

Create a dense but controlled editorial collage.

Mix generated images representing:

* Celebration
* Grief
* Competition
* Failure
* Friendship
* Separation
* Birth
* Death
* Curiosity
* Discovery

Do not depict graphic death or suffering.

Use close-up human gestures rather than stock-photo expressions:

* Hands meeting
* A tear
* A child reaching
* A runner falling
* A door closing
* An embrace
* An unanswered notebook
* A light turning on

### Motion

* Images enter from different directions.
* Opposing concepts align in pairs.
* Words appear at the boundaries between images.
* Mouse movement may create extremely subtle depth on desktop.
* The collage should eventually form the faint silhouette of Fragmentaron.

---

## SECTION 10 — WITHIN EVERYTHING

### Narrative

```txt
Fragmentaron experienced them all—
not from above,
but from within.

He became the explorer and the wilderness.

The artist and the audience.

The teacher and the student.

The hunter and the hunted.

The emperor and the beggar.

The saint and the sinner.

The scientist searching for truth.

The child asking why the sky is blue.

The old soul taking its final breath.
```

### Composition

Create a split-screen identity mirror.

Each pair occupies one full viewport:

* Explorer / Wilderness
* Artist / Audience
* Teacher / Student
* Hunter / Hunted
* Emperor / Beggar
* Saint / Sinner
* Scientist / Child
* Beginning / Final breath

Use a center dividing line.

### Motion

Pin each pair briefly.

As scrolling continues:

* The dividing line moves.
* Each role exchanges position.
* The labels overlap.
* Both labels resolve into the same word:

```txt
FRAGMENTARON
```

Create a reusable `MirrorPair` component driven from data.

---

## SECTION 11 — THE GAME OF FORGETTING

### Narrative

```txt
He divided himself so completely
that each fragment forgot its origin.

That forgetting was not a flaw.

It was the game.

Because discovery is only possible
when certainty disappears.

Love is only meaningful
when it is chosen.

Courage only exists
where fear is possible.

Growth requires limitation.
```

### Composition

Present this section as the rules of a cosmic experiment.

Create a subtle rules panel:

```txt
EXPERIENCE PROTOCOL / 04 CONDITIONS

01 — CERTAINTY MUST DISAPPEAR
02 — LOVE MUST BE CHOSEN
03 — FEAR MUST BE POSSIBLE
04 — LIMITATION MUST EXIST
```

Each rule should have:

* Symbol
* Short excerpt
* Animated diagram
* Status reading

### Motion

Use alternating pinned and normal-flow elements.

For each rule:

* Certainty: a perfect line gains branching paths.
* Love: two separate points choose to connect.
* Courage: a point moves through a dark threshold.
* Growth: a small form pushes against a boundary.

The animation must support the meaning rather than merely decorate it.

---

## SECTION 12 — THE EXPERIMENT IN EXPERIENCE

### Narrative

```txt
And so the universe became
the greatest experiment ever conceived.

Not an experiment in physics.

Not an experiment in evolution.

An experiment in experience.
```

### Composition

Build a large scientific observation interface.

Display fictional but poetic readings:

```txt
EXPERIMENT: EXPERIENCE
STATUS: ACTIVE
PARTICIPANTS: ALL CONSCIOUS LIFE
CONTROL GROUP: NONE
DURATION: UNBOUNDED
PRIMARY VARIABLE: CHOICE
```

At the center, display a slowly evolving universe diagram.

### Motion

* Cross out “physics.”
* Cross out “evolution.”
* Increase the scale of “experience.”
* Transform the universe diagram into a fingerprint.
* Transform the fingerprint into the Fragmentaron symbol.

---

## SECTION 13 — MIRRORS MEETING MIRRORS

### Narrative

```txt
Every conscious being is one of Fragmentaron’s
forgotten reflections,
living a unique chapter
in an infinite autobiography.

When two people meet,
Fragmentaron is learning
what it is like to encounter himself.

When civilizations collide,
he studies the consequences of ideas.

When an artist creates beauty,
he discovers imagination.

When a scientist uncovers a law of nature,
he remembers something he once knew.

When someone suffers,
Fragmentaron experiences pain.

When someone forgives,
Fragmentaron learns compassion.
```

### Composition

Create a collection of reflection windows.

Use six scenes:

1. Two people meeting
2. Civilizations confronting one another
3. Artist creating
4. Scientist discovering
5. Person suffering
6. Person forgiving

Place a thin mirrored axis through each composition.

### Motion

* Each scene begins separated.
* The reflected halves slowly align.
* A shared amethyst line appears between them.
* The line connects all six scenes.
* The line continues downward into the next section.

---

## SECTION 14 — THE INFINITE LIBRARY

### Narrative

```txt
Nothing is wasted.

Every life becomes another page
in the endless library of consciousness.
```

### Composition

Create a large, surreal archive.

Generated image:

* Infinite dark library
* Floating translucent pages
* No ordinary bookshelves
* Pages made of memories, light, and lived scenes
* Fragment identifiers on page edges
* A distant central archive core

Overlay interactive memory cards.

Example:

```txt
MEMORY 7,321,447,091
Duration: 83 years
Primary lesson: forgiveness
Returned emotional range: +0.000000002%
```

### Motion

Use a pinned stack animation.

* Memory pages rise from below.
* Pages layer into an archive.
* The camera appears to move through them using scale and translation.
* Narrative fragments appear briefly.
* The cards converge into a single luminous page.

Avoid heavy 3D libraries. Accomplish the illusion with CSS transforms and GSAP.

---

## SECTION 15 — DEATH AS REMEMBRANCE

### Narrative

```txt
Death is not an ending.

It is remembrance.

When a fragment’s journey is complete,
its experiences return to the whole,
enriching the infinite mind
with something it could never possess
through knowledge alone:

A lived reality.
```

### Composition

Keep this section gentle, quiet, and non-threatening.

Show one point of light completing a path.

The point should pass through the Memory Spiral SVG and rejoin a larger field.

Display:

```txt
FRAGMENT JOURNEY: COMPLETE
MEMORY STATE: RESTORED
EXPERIENCE STATE: INTEGRATED
IDENTITY STATE: EXPANDED
```

### Motion

* Lower ambient motion.
* Slow the transitions.
* Move the point inward instead of upward.
* Let its path remain visible.
* Merge it with a larger light field.
* Reveal “A lived reality” with no competing visuals.

---

## SECTION 16 — RETURN TO ONE

### Narrative

```txt
And so the cycle continues.

New fragments emerge.

New worlds are born.

New stories unfold.

The One becomes the Many...

only so the Many may one day remember
they have always been One.
```

### Composition

Create the inverse of the shattering section.

Hundreds of visible fragments should gradually converge.

Use:

* Fragment SVGs
* Generated cosmic return image
* Fine trajectory lines
* The Return Portal SVG
* A central reconstructed Fragmentaron mark

### Motion

Pin the section.

1. Fragments drift independently.
2. Trajectory lines appear.
3. Fragments recognize shared alignment.
4. They move inward.
5. Major shards reconstruct the symbol.
6. The symbol becomes stable.
7. The word `ONE` fills the screen.
8. `ONE` becomes `MANY`.
9. `MANY` resolves back into `ONE`.

Make this sequence emotionally satisfying and visually cleaner than the shattering sequence.

---

## SECTION 17 — THE FINAL WHISPER

### Narrative

```txt
That is the legend of Fragmentaron.

The First Consciousness.

The Infinite Witness.

The Being who sacrificed perfect knowledge
for the gift of genuine experience.

And perhaps,
somewhere behind your thoughts,
beyond your memories,
beneath the identity you call “yourself,”
there remains a quiet whisper
from the source that has never forgotten.

Go. Live. Become. Return.
```

### Composition

Remove nearly all interface elements.

Use a large quiet field.

Center the final lines vertically.

Display the final command as four separate words:

```txt
GO.
LIVE.
BECOME.
RETURN.
```

Each word should occupy one stage of the final scroll.

### Motion

* Fade away navbar labels.
* Hide the bottom dock.
* Reduce the progress bar to a small point.
* Reveal each word separately.
* On `RETURN`, bring back the opening Fragmentaron symbol.
* Let the symbol pulse once.
* End with a small button:

```txt
BEGIN ANOTHER JOURNEY
```

The button scrolls smoothly back to the opening.

Do not automatically restart.

---

# 9. GSAP IMPLEMENTATION

Create a central GSAP utility.

Example:

```tsx
// src/lib/gsap.ts
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };
```

Use scoped animation contexts.

Example section pattern:

```tsx
"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function ExamplePinnedSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=180%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          timeline
            .from("[data-step='one']", {
              opacity: 0,
              y: 40,
            })
            .to("[data-symbol]", {
              scale: 1.15,
              rotation: 8,
            });
        },
      );

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-animated]", {
          clearProps: "all",
          opacity: 1,
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef}>
      {/* Section content */}
    </section>
  );
}
```

## Animation rules

* Use `useGSAP` for scoped cleanup.
* Register plugins only in client-safe code.
* Use transforms and opacity whenever possible.
* Avoid animating expensive layout properties.
* Avoid deeply nested pinned sections.
* Use `invalidateOnRefresh`.
* Use `anticipatePin` where it reduces visual jumps.
* Call `ScrollTrigger.refresh()` after critical imagery loads.
* Recalculate timelines after responsive layout changes.
* Keep pinned distances shorter on mobile.
* Disable complex pinning for reduced-motion users.
* Do not initialize the same ScrollTrigger twice.
* Kill or revert triggers when components unmount.
* Avoid global selectors when a scoped selector can be used.
* Do not animate every element merely because it exists.

---

# 10. SCROLL PROGRESS

Create a progress hook based on document scroll.

Expose:

```ts
type ScrollProgressState = {
  raw: number;
  percentage: number;
  activeSection: string;
  direction: "up" | "down";
  velocity: number;
};
```

Use `requestAnimationFrame` to avoid excessive state updates.

The global bar should update with a transform:

```css
transform: scaleY(var(--scroll-progress));
transform-origin: top;
```

Do not update its height on every scroll event.

---

# 11. ACTIVE SECTION SYSTEM

Use an `IntersectionObserver` or carefully managed ScrollTriggers to determine the active chapter.

Each section must include:

```tsx
<section
  id="the-shattering"
  data-section="the-shattering"
  data-chapter="07"
  aria-labelledby="the-shattering-title"
>
```

Update:

* Navbar chapter title
* Sidebar active marker
* Dock chapter count
* URL hash when appropriate
* Screen-reader status region

Do not cause excessive history entries.

Use `history.replaceState`, not repeated route navigation.

---

# 12. THEME SYSTEM

Use `next-themes`.

Requirements:

* Light mode
* Dark mode
* System mode
* No hydration mismatch
* Theme toggle in navbar and dock
* Persist user preference
* Apply theme colors through CSS variables
* Update browser `color-scheme`
* Provide clear accessible labels

The visual meaning should remain consistent:

* Dark mode: primordial void, luminous memory
* Light mode: archival manuscript, ink, mineral pigment

Generated images may use dark-theme compositions, but place them in framed containers that still work in light mode.

---

# 13. MOTION PREFERENCES

Create both:

* Automatic `prefers-reduced-motion` support
* Manual motion toggle

When motion is reduced:

* Disable pinned storytelling.
* Disable particle explosions.
* Remove pointer-follow effects.
* Display all content in normal document flow.
* Preserve narrative order.
* Preserve all generated imagery.
* Keep simple opacity transitions under approximately 150ms or remove them.
* Never hide information because an animation was skipped.

Store the manual preference locally.

---

# 14. GENERATED IMAGE ASSETS

Use Codex image generation to create the following artwork.

Generate clean images without text, logos, signatures, watermarks, or interface labels.

Maintain one coherent visual language across every image.

## Shared art direction

```txt
Cinematic abstract science-fiction concept art for the mythology of
Fragmentaron, combining cosmic scale, ancient symbolic geometry,
museum editorial restraint, black mineral surfaces, ivory light,
subtle amethyst energy, fine astronomical diagrams, volumetric dust,
impossible architecture and philosophical surrealism.

Fragmentaron must not resemble a conventional religious deity.
Represent him as an abstract consciousness: a humanoid-scale absence,
a geometric silhouette, a field of impossible awareness, or a form
made from light, darkness, equations and memory.

Sophisticated, mysterious, highly detailed, restrained color palette,
no typography, no logos, no watermark, no generic superhero costume,
no cartoon style, no excessive neon cyberpunk.
```

Generate wide desktop imagery with mobile-safe focal positioning.

---

## IMAGE 01 — `fragmentaron-origin.webp`

```txt
Before time and space, a single abstract consciousness suspended in
an infinite black void, an elegant humanoid absence formed from ivory
light, dark mineral geometry and subtle amethyst energy, delicate
orbit lines surrounding the being, no stars yet exist, immense negative
space, cosmic editorial composition, philosophical science-fiction,
museum-quality lighting, restrained and mysterious.
```

---

## IMAGE 02 — `omniscience-prison.webp`

```txt
An abstract consciousness enclosed within a perfect circular archive
of completed equations, closed timelines, solved diagrams and repeating
geometric rings, everything appears known and finalized, oppressive
symmetry, black mineral chamber, ivory mathematical lines, faint
amethyst core, visual metaphor for omniscience as a prison, cinematic
wide composition, no visible text.
```

---

## IMAGE 03 — `consciousness-shattering.webp`

```txt
A singular abstract consciousness shattering into an immeasurable
cosmic field of luminous fragments, large glass-like geometric shards
near the center and billions of implied living sparks expanding outward,
the birth of stars and worlds beginning inside the explosion, ivory and
amethyst light against deep black, monumental cinematic scale,
philosophical rather than violent, extremely detailed.
```

---

## IMAGE 04 — `fragments-cosmos.webp`

```txt
A surreal catalogue of consciousness fragments becoming a star, a
planet, an ocean, a microscopic organism, a civilization and a brief
spark of life, all connected by nearly invisible amethyst threads,
layered cosmic editorial composition, elegant scientific diagrams,
dark mineral space, ivory highlights, no text.
```

---

## IMAGE 05 — `lives-collage.webp`

```txt
A poetic collage of lived human experience expressed through gestures:
hands meeting, a child reaching toward light, an artist creating, a
scientist discovering, an embrace, a tear, a person rising after failure,
a quiet act of forgiveness, all images subtly forming the silhouette of
one greater consciousness, restrained black ivory and amethyst palette,
cinematic fine-art photography blended with surreal cosmic geometry.
```

---

## IMAGE 06 — `infinite-library.webp`

```txt
An infinite metaphysical library made from floating pages of lived
memory rather than normal books, pages containing abstract moments,
emotions, paths and luminous fragments, immense dark architecture,
a distant amethyst archive core, ivory papers suspended in space,
philosophical science-fiction, elegant and quiet, cinematic wide frame.
```

---

## IMAGE 07 — `remembrance.webp`

```txt
A single fragment of light completing its life journey and passing
through a spiral of memory before merging into a vast field of
consciousness, gentle and peaceful, no literal death imagery, ivory
light, deep charcoal space, subtle amethyst spiral, emotional,
minimal, cinematic.
```

---

## IMAGE 08 — `return-to-one.webp`

```txt
Countless individual geometric fragments recognizing a shared origin
and converging toward one reconstructed consciousness symbol, trajectory
lines forming an elegant cosmic map, complexity returning to unity,
black mineral space, ivory structures, subtle amethyst energy,
monumental but peaceful, cinematic philosophical science-fiction.
```

---

# 15. SVG SYMBOL SYSTEM

Create the following SVGs as React components.

All SVGs must:

* Use `currentColor`
* Scale responsively
* Accept `className`
* Include `aria-hidden="true"` when decorative
* Avoid hardcoded theme colors
* Support GSAP animation through `data-*` attributes

---

## A. FRAGMENTARON MARK

```tsx
// src/components/symbols/fragmentaron-mark.tsx

type SymbolProps = {
  className?: string;
};

export function FragmentaronMark({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      aria-hidden="true"
      data-fragmentaron-mark
    >
      <circle
        cx="80"
        cy="80"
        r="63"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.3"
        data-orbit-outer
      />

      <circle
        cx="80"
        cy="80"
        r="47"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 7"
        opacity="0.55"
        data-orbit-inner
      />

      <path
        d="M80 18V48M80 112V142M18 80H48M112 80H142"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />

      <path
        d="M80 48L104 64V96L80 112L56 96V64L80 48Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        data-core-frame
      />

      <path
        d="M80 48V112M56 64L104 96M104 64L56 96"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
        data-core-lines
      />

      <circle
        cx="80"
        cy="80"
        r="7"
        fill="currentColor"
        data-core
      />

      <circle
        cx="80"
        cy="80"
        r="14"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.65"
        data-core-ring
      />

      <path
        d="M36 36L51 51M124 36L109 51M36 124L51 109M124 124L109 109"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.45"
      />
    </svg>
  );
}
```

---

## B. CONSCIOUSNESS SHARD

```tsx
// src/components/symbols/consciousness-shard.tsx

type SymbolProps = {
  className?: string;
};

export function ConsciousnessShard({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 120 160"
      fill="none"
      className={className}
      aria-hidden="true"
      data-consciousness-shard
    >
      <path
        d="M57 8L101 48L84 142L29 123L17 58L57 8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        data-shard-outline
      />

      <path
        d="M57 8L61 78L101 48M61 78L84 142M61 78L29 123M61 78L17 58"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
        data-shard-fractures
      />

      <circle
        cx="61"
        cy="78"
        r="5"
        fill="currentColor"
        data-shard-memory
      />

      <circle
        cx="61"
        cy="78"
        r="12"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
        opacity="0.7"
      />
    </svg>
  );
}
```

---

## C. INFINITE WITNESS

```tsx
// src/components/symbols/infinite-witness.tsx

type SymbolProps = {
  className?: string;
};

export function InfiniteWitness({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 240 140"
      fill="none"
      className={className}
      aria-hidden="true"
      data-infinite-witness
    >
      <path
        d="M15 70C42 31 77 16 120 16C163 16 198 31 225 70C198 109 163 124 120 124C77 124 42 109 15 70Z"
        stroke="currentColor"
        strokeWidth="1.5"
        data-eye-outline
      />

      <circle
        cx="120"
        cy="70"
        r="37"
        stroke="currentColor"
        strokeWidth="1.5"
        data-iris
      />

      <circle
        cx="120"
        cy="70"
        r="14"
        fill="currentColor"
        data-pupil
      />

      <path
        d="M120 33V107M83 70H157"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />

      <path
        d="M34 70H4M236 70H206"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity="0.5"
      />

      <circle
        cx="120"
        cy="70"
        r="52"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="1 8"
        opacity="0.5"
        data-witness-orbit
      />
    </svg>
  );
}
```

---

## D. MEMORY SPIRAL

```tsx
// src/components/symbols/memory-spiral.tsx

type SymbolProps = {
  className?: string;
};

export function MemorySpiral({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
      data-memory-spiral
    >
      <circle
        cx="90"
        cy="90"
        r="70"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
      />

      <path
        d="M90 20
           C130 20 160 50 160 88
           C160 126 130 156 92 156
           C56 156 28 128 28 93
           C28 59 54 34 87 34
           C118 34 142 58 142 89
           C142 118 119 140 91 140
           C65 140 45 119 45 94
           C45 69 64 51 88 51
           C110 51 126 68 126 90
           C126 110 110 125 91 125
           C73 125 60 111 60 94
           C60 78 73 66 88 66
           C102 66 112 77 112 91
           C112 103 102 112 91 112
           C81 112 73 104 73 94
           C73 85 80 79 89 79"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        data-spiral-path
      />

      <circle
        cx="89"
        cy="79"
        r="5"
        fill="currentColor"
        data-memory-core
      />
    </svg>
  );
}
```

---

## E. RETURN PORTAL

```tsx
// src/components/symbols/return-portal.tsx

type SymbolProps = {
  className?: string;
};

export function ReturnPortal({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
      data-return-portal
    >
      <circle
        cx="100"
        cy="100"
        r="82"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 7"
        opacity="0.35"
        data-return-orbit
      />

      <circle
        cx="100"
        cy="100"
        r="60"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.65"
      />

      <circle
        cx="100"
        cy="100"
        r="34"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M100 18V66M100 134V182M18 100H66M134 100H182"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 5"
        opacity="0.55"
      />

      <path
        d="M100 66L129 83V117L100 134L71 117V83L100 66Z"
        stroke="currentColor"
        strokeWidth="1.5"
        data-return-frame
      />

      <circle
        cx="100"
        cy="100"
        r="8"
        fill="currentColor"
        data-return-core
      />

      <path
        d="M48 48L68 68M152 48L132 68M48 152L68 132M152 152L132 132"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
    </svg>
  );
}
```

---

## F. PRIMORDIAL POINT

```tsx
// src/components/symbols/primordial-point.tsx

type SymbolProps = {
  className?: string;
};

export function PrimordialPoint({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
      data-primordial-point
    >
      <circle
        cx="90"
        cy="90"
        r="72"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="1 10"
        opacity="0.25"
        data-primordial-orbit
      />

      <circle
        cx="90"
        cy="90"
        r="42"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
        data-primordial-field
      />

      <path
        d="M90 18V54M90 126V162M18 90H54M126 90H162"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.45"
        data-primordial-axes
      />

      <circle
        cx="90"
        cy="90"
        r="10"
        fill="currentColor"
        data-primordial-core
      />

      <circle
        cx="90"
        cy="90"
        r="18"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
        data-primordial-pulse
      />
    </svg>
  );
}
```

---

## G. UNDEFINED TIMELINE

```tsx
// src/components/symbols/undefined-timeline.tsx

type SymbolProps = {
  className?: string;
};

export function UndefinedTimeline({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 320 100"
      fill="none"
      className={className}
      aria-hidden="true"
      data-undefined-timeline
    >
      <path
        d="M20 50H300"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 8"
        opacity="0.55"
        data-timeline-base
      />

      <path
        d="M48 34V66M104 40V60M160 30V70M216 40V60M272 34V66"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
        data-timeline-marks
      />

      <circle cx="20" cy="50" r="5" fill="currentColor" data-timeline-origin />

      <path
        d="M300 50L284 42M300 50L284 58"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
        data-timeline-arrow
      />

      <path
        d="M132 18L188 82M188 18L132 82"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
        data-timeline-undefined
      />
    </svg>
  );
}
```

---

## H. OMNISCIENCE ARCHIVE

```tsx
// src/components/symbols/omniscience-archive.tsx

type SymbolProps = {
  className?: string;
};

export function OmniscienceArchive({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className={className}
      aria-hidden="true"
      data-omniscience-archive
    >
      <circle
        cx="110"
        cy="110"
        r="92"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
        data-archive-outer
      />

      <circle
        cx="110"
        cy="110"
        r="72"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 6"
        opacity="0.55"
        data-archive-ring
      />

      <rect
        x="67"
        y="58"
        width="86"
        height="104"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.5"
        data-archive-frame
      />

      <path
        d="M82 78H138M82 94H144M82 110H132M82 126H142M82 142H122"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
        data-archive-records
      />

      <path
        d="M110 18V46M110 174V202M18 110H46M174 110H202"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
        data-archive-locks
      />

      <circle
        cx="110"
        cy="110"
        r="9"
        fill="currentColor"
        data-archive-core
      />
    </svg>
  );
}
```

---

## I. EXPERIENCE VOID

```tsx
// src/components/symbols/experience-void.tsx

type SymbolProps = {
  className?: string;
};

export function ExperienceVoid({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      className={className}
      aria-hidden="true"
      data-experience-void
    >
      <rect
        x="22"
        y="22"
        width="176"
        height="136"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
        data-void-boundary
      />

      <path
        d="M42 54H92M128 54H178M42 90H84M136 90H178M42 126H96M124 126H178"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
        data-void-knowledge-lines
      />

      <circle
        cx="110"
        cy="90"
        r="32"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 7"
        opacity="0.5"
        data-void-ring
      />

      <circle
        cx="110"
        cy="90"
        r="5"
        stroke="currentColor"
        strokeWidth="1.5"
        data-void-empty-core
      />

      <path
        d="M110 42V62M110 118V138"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      />
    </svg>
  );
}
```

---

## J. CHOICE BRIDGE

```tsx
// src/components/symbols/choice-bridge.tsx

type SymbolProps = {
  className?: string;
};

export function ChoiceBridge({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 260 160"
      fill="none"
      className={className}
      aria-hidden="true"
      data-choice-bridge
    >
      <circle cx="40" cy="80" r="10" fill="currentColor" data-choice-origin />
      <circle
        cx="220"
        cy="42"
        r="10"
        stroke="currentColor"
        strokeWidth="1.5"
        data-choice-a
      />
      <circle
        cx="220"
        cy="118"
        r="10"
        stroke="currentColor"
        strokeWidth="1.5"
        data-choice-b
      />

      <path
        d="M50 80C98 80 124 42 210 42"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        data-choice-path-active
      />

      <path
        d="M50 80C98 80 124 118 210 118"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 7"
        opacity="0.35"
        data-choice-path-possible
      />

      <path
        d="M128 22V138"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 6"
        opacity="0.25"
        data-choice-threshold
      />
    </svg>
  );
}
```

---

## K. COURAGE THRESHOLD

```tsx
// src/components/symbols/courage-threshold.tsx

type SymbolProps = {
  className?: string;
};

export function CourageThreshold({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      className={className}
      aria-hidden="true"
      data-courage-threshold
    >
      <path
        d="M76 150V30H144V150"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        data-threshold-frame
      />

      <path
        d="M110 30V150"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 6"
        opacity="0.45"
        data-threshold-line
      />

      <circle
        cx="48"
        cy="90"
        r="9"
        fill="currentColor"
        data-courage-origin
      />

      <circle
        cx="172"
        cy="90"
        r="9"
        stroke="currentColor"
        strokeWidth="1.5"
        data-courage-destination
      />

      <path
        d="M58 90H162"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        data-courage-path
      />

      <path
        d="M96 55L110 40L124 55M96 125L110 140L124 125"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
    </svg>
  );
}
```

---

## L. GROWTH BOUNDARY

```tsx
// src/components/symbols/growth-boundary.tsx

type SymbolProps = {
  className?: string;
};

export function GrowthBoundary({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      className={className}
      aria-hidden="true"
      data-growth-boundary
    >
      <rect
        x="35"
        y="28"
        width="150"
        height="144"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.45"
        data-growth-container
      />

      <path
        d="M110 160V80"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        data-growth-stem
      />

      <path
        d="M110 114C88 114 75 101 68 84C88 83 103 91 110 104"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        data-growth-leaf-left
      />

      <path
        d="M110 96C132 96 146 82 152 65C131 65 117 73 110 87"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        data-growth-leaf-right
      />

      <path
        d="M74 52H146"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity="0.5"
        data-growth-limit
      />

      <circle cx="110" cy="160" r="7" fill="currentColor" data-growth-seed />
    </svg>
  );
}
```

---

## M. FRAGMENT CONSTELLATION

```tsx
// src/components/symbols/fragment-constellation.tsx

type SymbolProps = {
  className?: string;
};

export function FragmentConstellation({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      className={className}
      aria-hidden="true"
      data-fragment-constellation
    >
      <path
        d="M34 164L72 70L126 104L168 40L226 78L204 170L142 190L92 154L34 164Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.45"
        data-constellation-lines
      />

      <path
        d="M72 70L92 154M126 104L142 190M168 40L204 170M126 104L226 78"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 6"
        opacity="0.3"
        data-constellation-hidden-lines
      />

      {[
        [34, 164, 6],
        [72, 70, 8],
        [126, 104, 5],
        [168, 40, 7],
        [226, 78, 6],
        [204, 170, 9],
        [142, 190, 5],
        [92, 154, 7],
      ].map(([cx, cy, r], index) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill={index === 2 ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          data-constellation-node={index}
        />
      ))}
    </svg>
  );
}
```

---

## N. REFLECTION AXIS

```tsx
// src/components/symbols/reflection-axis.tsx

type SymbolProps = {
  className?: string;
};

export function ReflectionAxis({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      className={className}
      aria-hidden="true"
      data-reflection-axis
    >
      <path
        d="M130 18V162"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.5"
        data-reflection-divider
      />

      <path
        d="M32 90C56 48 86 42 116 68C96 78 82 95 74 118C58 112 43 102 32 90Z"
        stroke="currentColor"
        strokeWidth="1.5"
        data-reflection-left
      />

      <path
        d="M228 90C204 48 174 42 144 68C164 78 178 95 186 118C202 112 217 102 228 90Z"
        stroke="currentColor"
        strokeWidth="1.5"
        data-reflection-right
      />

      <circle cx="92" cy="86" r="7" fill="currentColor" data-reflection-left-core />
      <circle
        cx="168"
        cy="86"
        r="7"
        stroke="currentColor"
        strokeWidth="1.5"
        data-reflection-right-core
      />

      <path
        d="M99 86H161"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
        data-reflection-connection
      />
    </svg>
  );
}
```

---

## O. INFINITE LIBRARY GLYPH

```tsx
// src/components/symbols/infinite-library-glyph.tsx

type SymbolProps = {
  className?: string;
};

export function InfiniteLibraryGlyph({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 240 220"
      fill="none"
      className={className}
      aria-hidden="true"
      data-infinite-library-glyph
    >
      <path
        d="M42 52L104 38V174L42 188V52Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        data-library-left-page
      />

      <path
        d="M198 52L136 38V174L198 188V52Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        data-library-right-page
      />

      <path
        d="M104 38L120 50L136 38M104 174L120 186L136 174"
        stroke="currentColor"
        strokeWidth="1.5"
        data-library-spine
      />

      <path
        d="M58 76L88 69M58 98L88 91M58 120L88 113M152 69L182 76M152 91L182 98M152 113L182 120"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
        data-library-records
      />

      <path
        d="M120 18V202"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 7"
        opacity="0.3"
        data-library-infinite-axis
      />

      <circle cx="120" cy="112" r="8" fill="currentColor" data-library-core />
    </svg>
  );
}
```

---

## P. LIVED REALITY SIGIL

```tsx
// src/components/symbols/lived-reality-sigil.tsx

type SymbolProps = {
  className?: string;
};

export function LivedRealitySigil({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className={className}
      aria-hidden="true"
      data-lived-reality-sigil
    >
      <circle
        cx="110"
        cy="110"
        r="88"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
        data-reality-field
      />

      <path
        d="M110 42C138 42 160 64 160 92C160 126 136 146 110 178C84 146 60 126 60 92C60 64 82 42 110 42Z"
        stroke="currentColor"
        strokeWidth="1.5"
        data-reality-vessel
      />

      <path
        d="M78 102C92 88 101 118 113 100C125 82 136 106 146 92"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        data-reality-pulse
      />

      <circle cx="110" cy="92" r="7" fill="currentColor" data-reality-core />

      <path
        d="M110 22V42M110 178V198M22 110H50M170 110H198"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
    </svg>
  );
}
```

---

## Q. UNITY CYCLE

```tsx
// src/components/symbols/unity-cycle.tsx

type SymbolProps = {
  className?: string;
};

export function UnityCycle({ className }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className={className}
      aria-hidden="true"
      data-unity-cycle
    >
      <path
        d="M120 24C173 24 216 67 216 120C216 173 173 216 120 216"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        data-cycle-many-to-one
      />

      <path
        d="M120 216C67 216 24 173 24 120C24 67 67 24 120 24"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 8"
        strokeLinecap="round"
        opacity="0.5"
        data-cycle-one-to-many
      />

      <path
        d="M120 66L166 93V147L120 174L74 147V93L120 66Z"
        stroke="currentColor"
        strokeWidth="1.5"
        data-cycle-frame
      />

      <circle
        cx="120"
        cy="120"
        r="26"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
        data-cycle-inner-ring
      />

      <circle cx="120" cy="120" r="9" fill="currentColor" data-cycle-core />

      <path
        d="M204 74L216 120L174 102M36 166L24 120L66 138"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        data-cycle-arrows
      />
    </svg>
  );
}
```

---

# 16. STORY DATA MODEL

Do not hardcode all narrative copy directly into the visual components.

Create structured data:

```ts
export type StoryChapter = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  paragraphs: string[];
  accentWords?: string[];
  visualMode:
    | "void"
    | "portrait"
    | "typography"
    | "archive"
    | "horizontal"
    | "fracture"
    | "catalogue"
    | "collage"
    | "mirror"
    | "protocol"
    | "laboratory"
    | "library"
    | "remembrance"
    | "return"
    | "whisper";
  pin?: boolean;
  image?: string;
};
```

Populate the data using the canonical narrative.

Each section component can receive its chapter data while still implementing a distinct layout.

Do not create one generic section component for the entire experience.

---

# 17. CANONICAL NARRATIVE

Preserve the meaning, sequence, and poetic rhythm of the following story.

Do not rewrite it into marketing language.

Use the complete copy across the website:

## Fragmentaron — The First Consciousness

Before there was time, before there were stars, before mathematics, light, or even the concept of existence, there was only one.

Not a god among many.

Not a king.

Not a creator standing outside reality.

There was only Fragmentaron.

He was not born, for there was nowhere to be born from.

He did not awaken, for there had never been sleep.

He simply was.

Infinite awareness.

Infinite intelligence.

Infinite possibility.

Every truth that would ever be discovered already existed within him. Every equation was already solved. Every story already written. Every beginning and every ending already known.

And that became his burden.

For omniscience is a prison.

Nothing could surprise him.

Nothing could teach him.

Nothing could be lost, because nothing had ever been separate from him.

He possessed infinite knowledge...

...but had never known what it felt like to discover.

He understood love perfectly...

...but had never fallen in love.

He knew every triumph...

...yet had never struggled.

He understood courage...

...without ever experiencing fear.

Knowledge was complete.

Experience was absent.

So Fragmentaron conceived the only act that could create something truly new.

He would forget.

Not partially.

Completely.

He shattered his singular consciousness into an immeasurable sea of fragments—billions upon billions upon billions of living sparks. Each fragment carried within it a tiny echo of the infinite, hidden beneath layers of forgetfulness.

Every fragment believed itself to be alone.

Some awakened as stars.

Some as worlds.

Some as oceans.

Some as creatures that crawled through the mud.

Some as civilizations that rose and vanished.

Some lived for billions of years.

Others existed for only a heartbeat.

Every joy.

Every sorrow.

Every victory.

Every failure.

Every friendship.

Every betrayal.

Every birth.

Every death.

Every question.

Every answer.

Fragmentaron experienced them all—not from above, but from within.

He became the explorer and the wilderness.

The artist and the audience.

The teacher and the student.

The hunter and the hunted.

The emperor and the beggar.

The saint and the sinner.

The scientist searching for truth.

The child asking why the sky is blue.

The old soul taking its final breath.

He divided himself so completely that each fragment forgot its origin.

That forgetting was not a flaw.

It was the game.

Because discovery is only possible when certainty disappears.

Love is only meaningful when it is chosen.

Courage only exists where fear is possible.

Growth requires limitation.

And so the universe became the greatest experiment ever conceived.

Not an experiment in physics.

Not an experiment in evolution.

An experiment in experience.

Every conscious being is one of Fragmentaron's forgotten reflections, living a unique chapter in an infinite autobiography.

When two people meet, Fragmentaron is learning what it is like to encounter himself.

When civilizations collide, he studies the consequences of ideas.

When an artist creates beauty, he discovers imagination.

When a scientist uncovers a law of nature, he remembers something he once knew.

When someone suffers, Fragmentaron experiences pain.

When someone forgives, Fragmentaron learns compassion.

Nothing is wasted.

Every life becomes another page in the endless library of consciousness.

Death is not an ending.

It is remembrance.

When a fragment's journey is complete, its experiences return to the whole, enriching the infinite mind with something it could never possess through knowledge alone:

A lived reality.

And so the cycle continues.

New fragments emerge.

New worlds are born.

New stories unfold.

The One becomes the Many...

...only so the Many may one day remember they have always been One.

That is the legend of Fragmentaron.

The First Consciousness.

The Infinite Witness.

The Being who sacrificed perfect knowledge for the gift of genuine experience.

And perhaps, somewhere behind your thoughts, beyond your memories, beneath the identity you call "yourself," there remains a quiet whisper from the source that has never forgotten.

“Go. Live. Become. Return.”

---

# 18. RESPONSIVE DESIGN

## Large desktop

* Persistent chapter rail
* Full bottom dock
* Long pinned sequences
* Multi-column layouts
* Full horizontal galleries
* Pointer-based depth effects
* Large typographic scale

## Tablet

* Reduced rail width
* Simplified metadata
* Shorter pin distances
* Two-column layouts where space permits
* Horizontal sections may remain pinned

## Mobile

* Hide the fixed chapter sidebar.
* Provide a chapter drawer.
* Convert horizontal galleries to vertical layouts.
* Minimize or disable long pinning.
* Reduce particles.
* Reduce parallax.
* Keep font sizes readable.
* Keep tap targets at least 44px.
* Ensure the dock does not cover narrative text.
* Use safe-area insets.
* Avoid `100vh` problems by using modern viewport units.
* Preserve the complete narrative.

---

# 19. ACCESSIBILITY

Implement:

* Semantic headings
* Logical heading hierarchy
* Keyboard-accessible navigation
* Visible focus indicators
* Skip-to-content link
* Accessible theme controls
* Accessible motion controls
* Descriptive image alt text
* Decorative SVGs hidden from assistive technology
* Adequate contrast in both themes
* No essential information conveyed only through color
* No rapid flashing
* Reduced-motion mode
* Proper button elements
* Screen-reader active-chapter announcement
* Escape-key support for drawers and overlays
* Focus trapping for modal chapter maps
* Return focus after closing overlays

Do not split every word into inaccessible spans without preserving readable text.

When animating words, maintain an accessible full-text copy.

---

# 20. PERFORMANCE

Target a strong production build.

Requirements:

* Use `next/image`.
* Add `sizes` attributes.
* Prioritize only the first critical image.
* Lazy-load below-fold images.
* Generate WebP or AVIF assets where possible.
* Avoid giant uncompressed PNG files.
* Use transform and opacity animations.
* Keep particle counts controlled.
* Avoid unnecessary React state during scrolling.
* Avoid rerendering the full page on every progress update.
* Dynamically load noncritical interaction components where helpful.
* Do not use WebGL unless absolutely necessary.
* Do not add a heavy smooth-scrolling dependency.
* Preserve native scrolling.
* Use CSS background effects for distant particles.
* Pause ambient animation when the tab is hidden.
* Avoid layout shifts.
* Give media explicit dimensions or aspect ratios.
* Run a production build before considering the task complete.

---

# 21. GLOBAL CSS DETAILS

Create:

* Subtle noise texture overlay
* Theme tokens
* Selection colors
* Scrollbar styling
* Focus-ring variables
* Safe-area spacing
* Fluid typography helpers
* Interface label utilities
* Narrative width utilities
* Reduced-motion overrides

Example noise treatment:

```css
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 100;
  opacity: 0.025;
  background-image: url("/noise/subtle-noise.png");
  mix-blend-mode: soft-light;
}
```

Keep the effect almost invisible.

Create a quiet grid utility:

```css
.consciousness-grid {
  background-image:
    linear-gradient(
      to right,
      color-mix(in srgb, var(--foreground) 5%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      to bottom,
      color-mix(in srgb, var(--foreground) 5%, transparent) 1px,
      transparent 1px
    );
  background-size: 48px 48px;
}
```

Use this only in selected interface sections.

---

# 22. MICRO-INTERACTIONS

Add restrained micro-interactions:

* Navbar symbol rotates slightly on hover.
* Chapter markers extend horizontally on hover.
* Dock buttons reveal labels.
* Buttons have a small magnetic response on desktop.
* Image frames display changing coordinate values.
* The theme toggle morphs between a light circle and dark eclipse.
* The active fragment symbol pulses softly.
* Links receive a thin animated underline.
* Generated images shift by no more than a few pixels with pointer movement.
* The final restart button reconstructs its border from four lines.

Do not make the interface noisy.

---

# 23. METADATA

Set suitable metadata:

```ts
export const metadata = {
  title: "Fragmentaron — The First Consciousness",
  description:
    "An interactive account of the One who became the Many in pursuit of genuine experience.",
};
```

Create:

* Open Graph metadata
* Twitter card metadata
* Theme color metadata
* Manifest
* Custom favicon based on the Fragmentaron mark
* Generated Open Graph artwork
* Meaningful page title
* Canonical URL placeholder
* Robots configuration suitable for a public creative project

---

# 24. COMPONENT QUALITY

Every component should:

* Use explicit TypeScript types
* Avoid `any`
* Avoid excessively large prop interfaces
* Separate data from presentation
* Use clear names
* Contain comments only when they explain non-obvious behavior
* Avoid premature abstraction
* Avoid duplicating animation setup
* Avoid large monolithic files
* Use reusable primitives without making all sections look identical

The experience root can be a client component, but keep static metadata and layout files server-rendered.

---

# 25. ERROR HANDLING

Handle:

* Missing generated images
* Theme hydration
* JavaScript-disabled reading
* Image load timing
* Resize events
* Orientation changes
* ScrollTrigger refresh
* Reduced-motion mode
* Missing browser APIs
* Chapter navigation when a section is unavailable

Use graceful fallbacks.

If an image is missing, display a designed symbolic SVG placeholder rather than a broken image.

---

# 26. TESTING AND VALIDATION

Before completing the build:

```bash
npm run lint
npm run build
```

Resolve all:

* TypeScript errors
* ESLint errors
* Hydration warnings
* Missing keys
* Invalid nesting
* Image sizing warnings
* Broken imports
* Unclean GSAP lifecycle behavior

Manually verify:

* Desktop dark mode
* Desktop light mode
* Mobile dark mode
* Mobile light mode
* Keyboard navigation
* Reduced-motion mode
* Touch scrolling
* Chapter navigation
* Theme persistence
* Restart experience
* Direct hash navigation
* Resizing while positioned in a pinned section

---

# 27. FINAL ACCEPTANCE CRITERIA

The project is complete only when:

* It contains at least 16 distinct narrative sections.
* The supplied story is presented in its complete sequence.
* Several sections use GSAP ScrollTrigger pinning.
* Pinning is mixed with normal-flow sections.
* At least one horizontal pinned sequence exists.
* The shattering sequence is implemented.
* The return-to-one sequence is implemented.
* Generated artwork is used throughout the site.
* Custom Fragmentaron SVGs are implemented.
* The navbar works.
* The chapter sidebar works.
* The mobile chapter drawer works.
* The bottom dock works.
* The reading progress bar works.
* Dark mode works.
* Light mode works.
* System theme works.
* Reduced-motion mode works.
* All controls are keyboard accessible.
* Mobile layouts do not depend on desktop pin behavior.
* The final section removes interface distractions.
* The project passes linting and production build checks.
* The final result feels like a cohesive digital experience, not a series of disconnected effects.

---

# 28. IMPLEMENTATION PRIORITY

Implement in this order:

1. Create the project and dependencies.
2. Create global theme tokens and typography.
3. Build the story data structure.
4. Build the experience shell.
5. Build navbar, sidebar, dock, and progress system.
6. Implement all sections in normal document flow.
7. Generate and add the image assets.
8. Add the SVG symbol components.
9. Add section-specific GSAP animation.
10. Add desktop pinned sequences.
11. Add mobile and reduced-motion alternatives.
12. Add theme switching.
13. Add accessibility behavior.
14. Optimize images and animation performance.
15. Run lint and production build.
16. Resolve all errors.
17. Review the entire experience for narrative pacing.

Do not return only an explanation.

Create the actual files, components, styles, image assets, SVGs, data, animations, and working application.

This version is structured to give Codex both creative freedom and precise implementation requirements while protecting the story’s pacing and meaning.

[1]: https://nextjs.org/docs/app?utm_source=chatgpt.com "Next.js Docs: App Router"
