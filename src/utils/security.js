import DOMPurify from 'dompurify';

/**
 * Sanitizes a string to prevent basic XSS attacks.
 * Uses DOMPurify to strip any malicious HTML/scripts.
 * 
 * @param {string} input - The raw input string from the user.
 * @returns {string} - The sanitized string.
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return DOMPurify.sanitize(input, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
}

/**
 * Validates whether a value retrieved from storage matches the expected type.
 * If not, returns a fallback value. Safe against parsing errors.
 * 
 * @param {string | null} rawValue - The raw JSON string from storage.
 * @param {string} expectedType - The expected JS type (e.g., 'object', 'string').
 * @param {any} fallback - The fallback value if validation fails.
 * @returns {any} - The validated parsed value or fallback.
 */
export function validateStorageValue(rawValue, expectedType, fallback) {
  if (!rawValue) return fallback;
  
  try {
    const parsed = JSON.parse(rawValue);
    // Specifically handle arrays if expectedType is 'array'
    if (expectedType === 'array' && Array.isArray(parsed)) {
      return parsed;
    }
    // Handle objects specifically (null is technically an object in JS)
    if (expectedType === 'object' && typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
      return parsed;
    }
    // Fallback for primitive types
    if (typeof parsed === expectedType && expectedType !== 'array' && expectedType !== 'object') {
      return parsed;
    }
    return fallback;
  } catch {
    // Suppress console error to avoid polluting logs in production, 
    // just return fallback.
    return fallback;
  }
}
