/**
 * Shared AZEC Digital lockup geometry.
 *
 * Letterforms stay on the original coordinates (A starts at x=4, C ends at
 * x=168, stroke 2.4). Hairlines now match the outer ink of A and C:
 *   left  2.413043 → 48.5
 *   right 123.717391 → 169.804348
 * both 46.086957 units long.
 *
 * The viewBox is trimmed to 172 so the empty right side no longer pulls
 * the mark off-centre. DIGITAL is live text: x is the hairline midpoint
 * plus half the trailing letter-spacing, so the glyphs sit optically
 * centred with the site font (Geist).
 */
export const AZEC_LOCKUP_VIEWBOX_WIDTH = 172;

export const AZEC_HAIRLINE_LEFT_X1 = 2.413043;
export const AZEC_HAIRLINE_LEFT_X2 = 48.5;
export const AZEC_HAIRLINE_RIGHT_X1 = 123.717391;
export const AZEC_HAIRLINE_RIGHT_X2 = 169.804348;

export const AZEC_DIGITAL_LETTER_SPACING = 3.5;
export const AZEC_DIGITAL_FONT_SIZE = 11;

/** Hairline span centre, shifted to cancel trailing SVG letter-spacing. */
export const AZEC_DIGITAL_X =
  (AZEC_HAIRLINE_LEFT_X1 + AZEC_HAIRLINE_RIGHT_X2) / 2 +
  AZEC_DIGITAL_LETTER_SPACING / 2;

/** Site body font, then fallbacks for standalone SVG files. */
export const AZEC_DIGITAL_FONT_FAMILY =
  "var(--font-geist-sans), Geist, ui-sans-serif, system-ui, sans-serif";
