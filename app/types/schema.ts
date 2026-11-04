// types/movements/schema.ts

// 1. Mandatory Phase 01 Brief (Strict)
export interface ClientBrief {
  clientName: string;
  industry: string;
  location: string;
  targetAudience: string;
  aestheticGoal: string;
  brandTone: string[];
  providedAssets: string[];
  coreChallenge: string;
  deliverables: string[];
}

// 2. Movement Meta Info
export interface MovementMeta {
  id: string; // e.g. "warm-organic-moes-nails"
  title: string; // e.g. "Warm Organic Minimalism"
  styleName: string; // e.g. "Warm Organic Minimalism"
  date: string;
  category: string;
  description: string;
  liveUrl?: string;
  tags?: string[];
}

// 3. Exhaustive Media / Asset Descriptor
export interface MediaAsset {
  src: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  type?: "image" | "video" | "audio";
  poster?: string;
}

// 4. Exhaustive Interactive Item / Card / Product Model
export interface UniversalItem {
  id?: string;
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  description?: string;
  body?: string | string[];
  price?: string | number;
  badge?: string;
  status?: string;
  tags?: string[];
  media?: MediaAsset | string;
  metadata?: Record<string, string | number | boolean>;
  link?: {
    label?: string;
    href?: string;
    target?: string;
  };
  features?: string[];
}

// 5. Exhaustive Metric / Statistic Pill
export interface MetricItem {
  value: string;
  label: string;
  caption?: string;
}

// 6. Audio / Music Module Spec
export interface AudioModule {
  trackTitle?: string;
  artist?: string;
  album?: string;
  bpm?: string | number;
  rpm?: string;
  audioSrc?: string;
  spotifyUrl?: string;
  coverArt?: string;
}

// 7. THE UNIVERSAL SECTION BLOCK
// Every single section (01 to 05, Hero, etc.) uses this exact shape.
export interface UniversalSectionBlock {
  // Identifiers
  id: string;
  sectionNumber?: string;
  label?: string;

  // Typographic Hierarchy
  eyebrow?: string;
  title?: string;
  titleItalic?: string;
  subtitle?: string;
  description?: string;
  body?: string | string[];

  // Statuses, Badges & Labels
  badge?: string;
  status?: string;
  tags?: string[];

  // Media & Visuals
  heroImage?: MediaAsset | string;
  gallery?: Array<MediaAsset | string>;
  skilletImage?: string;

  // Numeric Stats / Fast Facts
  metrics?: MetricItem[];

  // Repeated Items / Cards / Lineups / FAQs
  items?: UniversalItem[];

  // Calls to Action / Links
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };

  // Specialized Embedded Widgets (Optional)
  audio?: AudioModule;
  locationDetails?: {
    address?: string;
    neighborhood?: string;
    coordinates?: string;
    hours?: string[];
    policies?: string[];
  };

  // Safety Escape Hatch
  [key: string]: any;
}

// 8. Global Navigation & Footer Data
export interface GlobalNavData {
  brandName: string;
  subBrandName?: string;
  logoImage?: string | null;
  statusBadge?: string;
  menuLabel?: string;
  links: Array<{
    id?: string;
    label: string;
    href: string;
    indexNumber?: string;
  }>;
  primaryAction?: {
    label: string;
    href: string;
    variant?: string;
  };
  [key: string]: any;
}

export interface GlobalFooterData {
  colophonText?: string;
  copyright?: string;
  backToTopLabel?: string;
  socialLinks?: Array<{
    label: string;
    href: string;
  }>;
  [key: string]: any;
}

// 9. Shared View Container for Dual-Mode (Live & Educational)
export interface MovementSections {
  navbar: GlobalNavData;
  hero: UniversalSectionBlock;
  section01: UniversalSectionBlock;
  section02: UniversalSectionBlock;
  section03: UniversalSectionBlock;
  section04: UniversalSectionBlock;
  section05: UniversalSectionBlock;
  footer: GlobalFooterData;
  [key: string]: any;
}

// 10. Phase 11: Build Teardown & Case Study Architecture
export interface KeyDecision {
  area: string;
  choice: string;
  rationale: string;
}

export interface CommercialSignal {
  vector: string;
  expectedOutcome: string;
}

export interface CommercialHypothesis {
  primaryGoal: string;
  signals: CommercialSignal[];
}

export interface CaseStudyRationale {
  angle: string;
  decisions: KeyDecision[];
  scrapped: string[];
  takeaway: string;
  hypothesis: CommercialHypothesis;
}

// 11. Root Movement Contract
export interface DesignMovementPayload {
  id?: string;
  slug?: string;
  meta: MovementMeta;
  brief: ClientBrief;
  live: MovementSections;
  educational: MovementSections;
  caseStudy: CaseStudyRationale;
  tokens?: Record<string, any>;
  curriculum?: Record<string, any>;
  [key: string]: any;
}
