/** Семантические отступы: inner / outer / paddings. */
export const spacingSemantic = {
  inner: {
    noGap: '',
    closest: '2px',
    close: '4px',
    related: '8px',
    grouped: '16px',
    xsClosest: '1px',
  },
  outer: {
    close: '8px',
    related: '16px',
    grouped: '24px',
    subSection: '48px',
    section: '56px',
  },
  paddings: {
    compact: '8px',
    default: '16px',
    relaxed: '24px',
    large: '32px',
    section: '48px',
    xsCompact: '6px',
    compactMedium: '12px',
    medium: '20px',
    xxsCompact: '2px',
  },
} as const
