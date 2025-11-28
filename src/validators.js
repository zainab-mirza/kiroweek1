/**
 * URL Validation Module
 * Validates user input URLs according to specification
 */

/**
 * Validates if a string is a valid URL
 * @param {string} urlString - The URL string to validate
 * @returns {boolean} True if valid URL, false otherwise
 * 
 * Validates:
 * - URL must have http:// or https:// protocol
 * - URL must not be empty or whitespace-only
 * - URL must be properly formatted
 */
function isValidUrl(urlString) {
    // Check for empty or whitespace-only strings
    if (!urlString || typeof urlString !== 'string' || urlString.trim() === '') {
        return false;
    }

    try {
        // Attempt to create a URL object
        const url = new URL(urlString);

        // Check for valid protocol (http or https only)
        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
            return false;
        }

        // Check that hostname exists
        if (!url.hostname) {
            return false;
        }

        return true;
    } catch (error) {
        // URL constructor throws if URL is invalid
        return false;
    }
}

/**
 * Sanitizes a URL string by trimming whitespace
 * @param {string} urlString - The URL string to sanitize
 * @returns {string} Trimmed URL string
 */
function sanitizeUrl(urlString) {
    return urlString.trim();
}

/**
 * Validates and returns error message for invalid URLs
 * @param {string} urlString - The URL string to validate
 * @returns {string|null} Error message if invalid, null if valid
 */
function getValidationError(urlString) {
    if (!urlString || urlString.trim() === '') {
        return 'URL cannot be empty';
    }

    if (typeof urlString !== 'string') {
        return 'URL must be a text string';
    }

    if (!isValidUrl(urlString)) {
        return 'Please enter a valid URL (http:// or https://)';
    }

    return null;
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isValidUrl,
        sanitizeUrl,
        getValidationError
    };
}
