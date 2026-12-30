import {
  AZEC_DIGITAL_FONT_FAMILY,
  AZEC_DIGITAL_FONT_SIZE,
  AZEC_DIGITAL_LETTER_SPACING,
  AZEC_DIGITAL_X,
  AZEC_HAIRLINE_LEFT_X1,
  AZEC_HAIRLINE_LEFT_X2,
  AZEC_HAIRLINE_RIGHT_X1,
  AZEC_HAIRLINE_RIGHT_X2,
  AZEC_LOCKUP_VIEWBOX_WIDTH,
} from "./azec-lockup-geometry";

interface AzecDigitalLockupProps {
  className?: string;
  /** Override the accent for the E-bar and DIGITAL fill. Defaults to AZEC blue. */
  accent?: string;
  label?: string;
}

/**
 * Official AZEC DIGITAL lockup — inline SVG, navbar-optimised.
 *
 * Matches the brand asset (azec-full-*.svg):
 *   - AZEC wordmark in geometric strokes (currentColor)
 *   - Middle E-bar in the AZEC blue (`#2D7BFF`)
 *   - Two hairline rules flanking DIGITAL, aligned to the outer A and C
 *   - DIGITAL in spaced smallcaps, blue, slightly softened
 *
 * The viewBox is 172x56 (vs the asset's 172x90) — the wordmark coords
 * are kept identical, only the vertical distance between wordmark and
 * DIGITAL is compressed so the lockup stays legible at small heights
 * (h-9 / h-10 — ~36–40px tall). Visual proportions of the individual
 * letterforms are unchanged. Width is trimmed so the letters keep the
 * same rendered size as the previous 200-wide box.
 *
 * Use `text-foreground` on the parent for the white-on-dark variant.
 */
export function AzecDigitalLockup({
  className,
  accent = "#2D7BFF",
  label = "AZEC Digital",
}: AzecDigitalLockupProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${AZEC_LOCKUP_VIEWBOX_WIDTH} 56`}
      fill="none"
      role="img"
      aria-label={label}
      textRendering="geometricPrecision"
      className={className}
    >
      {/* Wordmark — A · Z · E (with accent middle bar) · C */}
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="square">
        <path d="M 4 42 L 18 6 L 32 42" />
        <path d="M 46 6 L 78 6 L 46 42 L 78 42" />
        <line x1="90" y1="6" x2="122" y2="6" />
        <line x1="90" y1="24" x2="112" y2="24" stroke={accent} />
        <line x1="90" y1="42" x2="122" y2="42" />
        <path d="M 168 14 A 18 18 0 1 0 168 36" />
      </g>

      {/* DIGITAL row — hairlines flanking spaced smallcaps */}
      <line
        x1={AZEC_HAIRLINE_LEFT_X1}
        y1="50"
        x2={AZEC_HAIRLINE_LEFT_X2}
        y2="50"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
      <text
        x={AZEC_DIGITAL_X}
        y="54"
        textAnchor="middle"
        fill={accent}
        opacity="0.85"
        fontFamily={AZEC_DIGITAL_FONT_FAMILY}
        fontSize={AZEC_DIGITAL_FONT_SIZE}
        letterSpacing={AZEC_DIGITAL_LETTER_SPACING}
        fontWeight="500"
      >
        DIGITAL
      </text>
      <line
        x1={AZEC_HAIRLINE_RIGHT_X1}
        y1="50"
        x2={AZEC_HAIRLINE_RIGHT_X2}
        y2="50"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
    </svg>
  );
}
