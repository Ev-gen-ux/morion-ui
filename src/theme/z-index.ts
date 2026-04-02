/**
 * Коллекция слоёв наложения (стек контекстов).
 */
export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  toast: 1060,
} as const
