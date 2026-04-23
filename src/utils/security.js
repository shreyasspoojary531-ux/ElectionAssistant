/**
 * Sanitizes a string to prevent basic XSS attacks.
 * Escapes characters like <, >, &, ", and '.
 * 
 * @param {string} input - The raw input string from the user.
 * @returns {string} - The sanitized string.
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates whether a value retrieved from storage matches the expected type.
 * If not, returns a fallback value.
 * 
 * @param {any} value - The value to validate.
 * @param {string} expectedType - The expected JS type (e.g., 'object', 'string').
 * @param {any} fallback - The fallback value if validation fails.
 * @returns {any} - The validated value or fallback.
 */
export function validateStorageValue(value, expectedType, fallback) {
  if (typeof value === expectedType) return value;
  return fallback;
}
