/**
 * The case-study content model, shared by every project.
 *
 * A published case supplies data for the full template in PT and EN. The template owns its
 * section order and decorative art. Test fixtures can render isolated sections.
 */
import type { ImageMetadata } from 'astro';
import type { LogoName } from '../art/logos';
import type { PixelIconName, PixelName } from '../art/icons';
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
  stack: { label: string; items: LogoName[] };
  /** The overlapping terminal is required for published content. Isolated hero fixtures may omit it. */
  log?: { title: string; lines: { text: string; tone: 'cmd' | 'ok' | 'info' | 'dim' }[] };
}

export interface SummaryContent {
  headline: Headline;
  lead: string;
  role: { label: string; body: Inline[] };
  panel: {
    eyebrow: string;
    name: string;
    facts: { label: string; value: string }[];
    links: { kind: 'repository' | 'readme' | 'live'; label: string; href: string }[];
  };
}

export interface ProblemContent {
  headline: Headline;
  intro: string;
  /**
   * Distinct difficulties caused by the problem, any number (the panels arrange themselves).
   * `icon` is a contextual glyph from the shared pixel registry (src/art/icons.ts).
   */
  points: { icon: ContextIcon; title: string; text: string }[];
}

/**
 * A contextual glyph: any icon of the shared pixel registry, drawn white or violet by the section.
 * Technology logos are a separate set (`LogoName`) and never stand in for one.
 */
export type ContextIcon = PixelIconName;

/** Glyphs for the Solution process. */
export type SolutionIcon = ContextIcon;

export interface SolutionContent {
  headline: Headline;
  lead: string;
  detail: string;
  /** The approach as stages, in order: one sentence each, no implementation detail. */
  steps: { icon: SolutionIcon; title: string; text: string }[];
}

export type ArchitectureIcon = PixelIconName | { context: PixelIconName; technology: LogoName; companion?: LogoName };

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

export interface ArchitecturePipeline {
  /** Accessible name and decorative file title for the selector. */
  label: string;
  file: string;
  defaultId: string;
  items: PipelineItem[];
}

export interface ArchitectureContent {
  headline: Headline;
  lead: string;
  /** How the components connect, for assistive technology. */
  summary: string;
  pipeline: ArchitecturePipeline;
}

/** Glyphs for the Implementation blocks. */
export type ImplementationIcon = ContextIcon;

export interface ImplementationContent {
  headline: Headline;
  lead: string;
  /** Accessible name of the timeline: implementation areas, not an execution order. */
  timelineLabel: string;
  /** Accessible name of each item's step list. */
  sequenceLabel: string;
  /**
   * One engineering mechanism per block, any number (the windows arrange themselves); `sequence` is
   * its steps in order (a process, not code).
   */
  cards: { icon: ImplementationIcon; title: string; text: string; sequence: string[] }[];
}

/**
 * Outcomes, not features. The checks are the qualitative evidence every case gives; figures are
 * optional and only for numbers the project really measured. `value` must be a checkable fact about
 * the delivered system (no unmeasured percentages, multipliers, or uptime claims).
 */
export interface ResultsContent {
  headline: Headline;
  lead: string;
  /** The outcomes as passed checks: a short status line and the one detail that backs it. */
  checks: { title: string; detail: string }[];
  /**
   * Verified figures read out beside the checks: a number and what it counts. Omit the field when
   * the project has no meaningful measurement; the terminal then shows the checks alone. When
   * present it must list at least one figure.
   */
  figures?: { value: string; label: string }[];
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

/** One language's content for the complete case template. */
export interface CaseContent {
  title: string;
  description: string;
  hero: HeroContent & Required<Pick<HeroContent, 'log'>>;
  summary: SummaryContent;
  problem: ProblemContent;
  solution: SolutionContent;
  architecture: ArchitectureContent;
  implementation: ImplementationContent;
  results: ResultsContent;
  contact: ContactContent;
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
 * and Start submenu, a taskbar entry and a contextual preview and a terminal in the maximized view. The desktop
 * keeps stable identities and emphasizes the first capture.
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
  sections?: never;
  content: Record<Locale, CaseContent>;
  /** The screenshot desktop's captures, in desktop order. */
  screenshots: Screenshot[];
  /** The Architecture section's external link (GitHub, Behance, documentation…), if the project has one. */
  resource?: ProjectResource;
  contactScene?: never;
}

/** Used only by dev/fixture routes that exercise parts of the template in isolation. */
export interface FixtureCase extends Pick<CaseStudy, 'slug' | 'resource'> {
  sections: SectionId[];
  content: Record<Locale, Pick<CaseContent, 'title' | 'description'> & Partial<Omit<CaseContent, 'hero'>> & { hero?: HeroContent }>;
  screenshots?: Screenshot[];
  contactScene?: ContactScene;
}
