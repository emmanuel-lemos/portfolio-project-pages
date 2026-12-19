/**
 * The case-study content model, shared by every project.
 *
 * A project is one `CaseStudy`: a slug, the sections it implements (in page order), and its PT and
 * EN content. Every section's content is optional; a case provides content for exactly the
 * sections it lists, which `validateCase` checks at build time. Project-specific words and art
 * (window titles, log lines, poster images) live in the project's content, never in components.
 */
import type { ImageMetadata } from 'astro';
import type { LogoName } from '../art/logos';
import type { PixelName } from '../art/icons';
import type { Locale, SectionId } from '../i18n';

/** A run of text. `accent` paints it in the brand accent; `strong` makes it bold. */
export interface Inline {
  text: string;
  accent?: true;
  strong?: true;
}
/** A headline is a list of lines; each line is a list of runs. */
export type Headline = Inline[][];

export interface HeroContent {
  headline: Headline;
  description: string;
  cta: { label: string; href: string };
  image: { src: ImageMetadata; alt: string };
  /** The band at the hero's foot: what the project is built with, in flow order. */
  stack: { label: string; items: { logo: LogoName; name: string }[] };
  /** Optional decorative terminal window hanging over the image (hidden from assistive technology). */
  log?: { title: string; lines: { text: string; tone: 'cmd' | 'ok' | 'dim' }[] };
}

export interface SummaryContent {
  headline: Headline;
  lead: string;
  role: { label: string; body: Inline[] };
  panel: {
    eyebrow: string;
    name: string;
    facts: { label: string; value: string }[];
    links: { kind: 'repository' | 'readme'; label: string; href: string }[];
  };
}

export interface ProblemContent {
  headline: Headline;
  intro: string;
  /** Distinct difficulties caused by the problem. `icon` picks one of the Problem section's glyphs. */
  points: { icon: 'platforms' | 'targets' | 'messages'; title: string; text: string }[];
  /**
   * The poster the section is printed on: decorative, at least 3840×2160. Its crop and the tear
   * positions are tuned for Dashboard Bling's black-cat artwork; another image needs a check.
   */
  poster: ImageMetadata;
}

/** Glyphs for the Solution process; deliberately separate from the Architecture icon set. */
export type SolutionIcon = 'extract' | 'process' | 'metrics' | 'display';

export interface SolutionContent {
  headline: Headline;
  lead: string;
  detail: string;
  /** The approach as four stages, in order: one sentence each, no implementation detail. */
  steps: { icon: SolutionIcon; title: string; text: string }[];
}

export type ArchitectureIcon = 'erp' | 'pipeline' | 'messages' | 'sheet' | 'dashboard';

/**
 * One selectable component of the pipeline. `tab` is the short label in the selector; `name`, `role`,
 * `text` and `points` fill the detail area when it's selected. `next` is how it relates to the
 * following item: `and` for a parallel input, `then` for the next stage.
 */
export interface PipelineItem {
  id: string;
  icon: ArchitectureIcon;
  tab: string;
  name: string;
  role: string;
  text: string;
  points: string[];
  /** Technologies behind this component. Kept as content; the panel no longer shows them as tag chips. */
  tags: string[];
  next?: 'and' | 'then';
}

export interface ArchitectureContent {
  headline: Headline;
  lead: string;
  /** How the components connect, for assistive technology; the selector shows it visually. */
  summary: string;
  pipeline: {
    /** Accessible name of the selector. */
    label: string;
    /** Decorative window title of the console (a file name). */
    file: string;
    /** Selected on load. */
    defaultId: string;
    items: PipelineItem[];
  };
}

/** Glyphs for the Implementation blocks. */
export type ImplementationIcon = 'integration' | 'processing' | 'automation' | 'dashboard';

export interface ImplementationContent {
  headline: Headline;
  lead: string;
  /** Accessible name of the timeline: implementation areas, not an execution order. */
  timelineLabel: string;
  /** Accessible name of each item's step list. */
  sequenceLabel: string;
  /** One engineering mechanism per block; `sequence` is its steps in order (a process, not code). */
  cards: { icon: ImplementationIcon; title: string; text: string; sequence: string[] }[];
}

/**
 * Outcomes, not features. `value` is the focal statement and must be a checkable fact about the
 * delivered system (no unmeasured percentages, multipliers, or uptime claims).
 */
export interface ResultsContent {
  headline: Headline;
  lead: string;
  /** The outcomes as passed checks: a short status line and the one detail that backs it. */
  checks: { title: string; detail: string }[];
  /** The figures behind them, read out beside the checks: a number and what it counts. */
  figures: { value: string; label: string }[];
  /** The terminal's decorative command line and status lights: only steps the project really runs. */
  terminal: { command: string; status: string[] };
}

/**
 * The closing call to action, spoken by the Contact scene's character: `headline` is the question
 * (the section's heading), `lead` one short supporting line. Both actions lead to the author's
 * portfolio site.
 */
export interface ContactContent {
  headline: Headline;
  lead: string;
  primaryLabel: string;
  secondaryLabel: string;
  /**
   * What the monitor in the scene shows, as a small in-world image: the hero image unless set here;
   * `false` leaves the screen blank. Never a made-up screenshot.
   */
  monitor?: ImageMetadata | false;
}

/** A looping pixel sprite: one row of equal, unpadded frames, and the first frame alone (reduced motion). */
export interface Sprite {
  sheet: ImageMetadata;
  still: ImageMetadata;
  frames: number;
}

/**
 * The Contact section's artwork: a room (with a monitor) and the speaker's dialogue portrait, idling
 * together on one `loop` (ms). `screen` is the monitor's display, in room-frame pixels from its top
 * left. The default is the cat's room (content/contact-scene.ts).
 */
export interface ContactScene {
  room: Sprite;
  portrait: Sprite;
  loop: number;
  screen: { x: number; y: number; width: number; height: number };
  /** The room described for assistive technology. */
  alt: Localized;
  /**
   * The backdrop behind the window and above the footer (decorative): pixel art drawn at `scale`
   * file pixels per art pixel, shown at whole art pixels and anchored at its bottom centre.
   */
  backdrop?: { image: ImageMetadata; scale: number };
}

/** One language's content: page metadata, then one entry per implemented section. */
export interface CaseContent {
  title: string;
  description: string;
  hero?: HeroContent;
  summary?: SummaryContent;
  problem?: ProblemContent;
  solution?: SolutionContent;
  architecture?: ArchitectureContent;
  implementation?: ImplementationContent;
  results?: ResultsContent;
  contact?: ContactContent;
}

type Localized = Record<Locale, string>;

/** What an external project link points to; it picks the default label and icon. */
export type ResourceType = 'github' | 'behance' | 'documentation' | 'live' | 'external';

/**
 * An external resource of the project, shown as the Architecture section's call to action. The
 * `type` is declared, never guessed from the URL. `label` overrides the type's default label
 * (`resourceLabels` in i18n.ts); `icon` overrides the type's default glyph.
 */
export interface ProjectResource {
  type: ResourceType;
  /** Absolute http(s) URL. */
  url: string;
  label?: Localized;
  icon?: PixelName;
}

/**
 * One capture on the screenshot desktop. Each becomes a window, a file in the Screenshots folder
 * and Start submenu, a taskbar entry and a viewer slide; array order is display order. Up to three
 * sit in a row (the first one leads); four or more open as a cascade.
 */
export interface Screenshot {
  /** Stable identifier and file name stem ("sales-ranking" → sales-ranking.webp): lowercase words joined by hyphens. */
  id: string;
  image: ImageMetadata;
  title: Localized;
  /** One short line placing the capture (whole dashboard or which panel), shown above the title. */
  context: Localized;
  description: Localized;
  alt: Localized;
}

export interface CaseStudy {
  /** URL segment: /projects/{slug} and /en/projects/{slug}. Lowercase words joined by hyphens. */
  slug: string;
  /** Implemented sections, in page order. Navigation is built from this list only. */
  sections: SectionId[];
  content: Record<Locale, CaseContent>;
  /** The screenshot desktop's captures (section `capturas`), any number. */
  screenshots?: Screenshot[];
  /** The Architecture section's external link (GitHub, Behance, documentation…), if the project has one. */
  resource?: ProjectResource;
  /** The Contact section's artwork, when a project needs other than the default cat's room. */
  contactScene?: ContactScene;
}
