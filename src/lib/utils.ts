// ==========================================
// Utility Helper Functions
// ==========================================

/**
 * Combines conditional class names cleanly
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Format numbers or currency
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}
