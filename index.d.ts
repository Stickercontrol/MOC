/**
 * Main filled action button — 52px tall, primary blue (danger red when destructive).
 */
export interface PrimaryButtonProps {
  children: React.ReactNode;
  /** Danger-red fill for destructive/emergency actions ("Call 911"). */
  destructive?: boolean;
  /** Renders at 40% opacity and ignores clicks. */
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/** Compact filled action inside a list row or card header. */
export interface RowActionButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/** Outline secondary button — 44px, light-blue stroke, primary text. */
export interface SecondaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/** Inline tappable text action, no chrome. */
export interface TextLinkProps {
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/**
 * Pass / Fail / N/A tristate for AF 1800 checklist items.
 * Fail on a safety-related item blocks completion upstream; the row owner
 * expands a note + photo section when value === "fail".
 */
export interface ChecklistToggleProps {
  /** null = unset */
  value?: "pass" | "fail" | "na" | null;
  onChange?: (value: "pass" | "fail" | "na") => void;
  style?: React.CSSProperties;
}

/** Search input + filter chips row (vehicle lists, fleet report). */
export interface FilterBarProps {
  query?: string;
  onQueryChange?: (q: string) => void;
  chips?: string[];
  selectedChip?: string;
  onChipSelect?: (chip: string) => void;
  placeholder?: string;
  style?: React.CSSProperties;
}

/** Dashed signature capture area; renders the captured signature or "Tap to sign". */
export interface SignatureFieldProps {
  /** Rendered in script style when present (stand-in for the stroke image). */
  signedName?: string;
  onTap?: () => void;
  style?: React.CSSProperties;
}

/** Blocking / warning / info banner. Blocking = solid danger bg + inverse action. */
export interface AlertBannerProps {
  kind: "blocking" | "warning" | "info";
  title: string;
  detail?: string;
  actionTitle?: string;
  onAction?: () => void;
  style?: React.CSSProperties;
}

/** Small inline "SAFETY" marker on safety-related checklist items. */
export interface SafetyTagProps {
  style?: React.CSSProperties;
}

/** Vehicle status chip — binds to the shared domain model status. */
export interface StatusBadgeProps {
  status: "in" | "out" | "maintDue" | "blocked";
  style?: React.CSSProperties;
}

/** Step indicator dot for multi-step flows (accident protocol, check out steps). */
export interface StepDotProps {
  state: "done" | "active" | "upcoming";
  number?: number;
  style?: React.CSSProperties;
}

/** Scanned-entity card: confirmed selection (blue tint) or pending (dashed, awaiting scan). */
export interface EntityCardProps {
  /** Uppercase label, e.g. "OPERATOR" or "VEHICLE". */
  label: string;
  title: string;
  /** Awaiting input — dashed border, "?" avatar. */
  pending?: boolean;
  trailing?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Icon + title + caption row; trailing badge, chevron, or button. */
export interface ListRowProps {
  /** Unicode glyph or short text rendered in the tinted icon square. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  caption?: React.ReactNode;
  trailing?: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/** White card with uppercase primary section label + arbitrary content. */
export interface SectionCardProps {
  label: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/** Dashed add-photo tile, pairs with PhotoThumb. */
export interface PhotoAddProps {
  size?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/** Captured-photo thumbnail. sizes: 110 (tablet) / 76 (phone) / 84 (grid). */
export interface PhotoThumbProps {
  /** Placeholder hatch pattern when omitted. */
  src?: string;
  size?: number;
  alt?: string;
  style?: React.CSSProperties;
}

/** Camera viewfinder chrome (overlay only — host renders the camera feed behind it). */
export interface ScannerOverlayProps {
  /** square 120px (QR/CAC) or wide 340×120 (license plate / VIN). */
  frame?: "square" | "plate";
  /** Gold instruction line at the top. */
  status?: string;
  /** Muted hint at the bottom. */
  hint?: string;
  height?: number;
  style?: React.CSSProperties;
}

/** Solid primary nav bar; danger variant for the accident protocol. */
export interface AppNavBarProps {
  title: string;
  /** Context line: "vehicle · operator". */
  subtitle?: string;
  /** Danger-red bar (accident protocol). */
  danger?: boolean;
  onBack?: () => void;
  height?: number;
  style?: React.CSSProperties;
}
