/**
 * Redirect Handler Module
 * Handles automatic redirects based on URL hash fragments
 */

/**
 * Extracts the Short ID from the URL hash
 * Expected format: #/abc123
 * @returns {string|null} The Short ID if found, null otherwise
 */
function extractIdFromHash() {
    const hash = window.location.hash;

    // Check if hash exists and matches expected format
    if (!hash || !hash.startsWith('#/')) {
        return null;
    }

    // Extract ID after #/
    const id = hash.substring(2);

    // Validate ID is not empty
    if (!id || id.trim() === '') {
        return null;
    }

    return id;
}

/**
 * Handles redirect on page load
 * If a valid Short ID is in the hash, redirects to the corresponding URL
 * If ID is not found, displays error message
 */
function handleRedirect() {
    const id = extractIdFromHash();

    // No hash fragment, normal page load
    if (!id) {
        return;
    }

    // Look up the mapping
    const url = getMapping(id);

    if (url) {
        // Valid mapping found, redirect
        try {
            window.location.href = url;
        } catch (error) {
            console.error('Error redirecting:', error);
            displayRedirectError('Failed to redirect. Please try again.');
        }
    } else {
        // Invalid or expired link
        displayRedirectError(`Link not found or has expired. The Short ID "${id}" does not exist.`);
    }
}

/**
 * Displays redirect error message in the UI
 * @param {string} message - The error message to display
 */
function displayRedirectError(message) {
    // Hide input section
    const inputSection = document.querySelector('.input-section');
    if (inputSection) {
        inputSection.style.display = 'none';
    }

    // Show redirect section
    const redirectSection = document.getElementById('redirectSection');
    if (redirectSection) {
        redirectSection.classList.remove('hidden');
    }

    // Set error message
    const redirectMessage = document.getElementById('redirectMessage');
    if (redirectMessage) {
        redirectMessage.textContent = message;
    }

    // Add home button handler
    const homeBtn = document.getElementById('homeBtn');
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            window.location.hash = '';
            location.reload();
        });
    }
}

/**
 * Generates a shortened URL with the given Short ID
 * @param {string} id - The Short ID
 * @returns {string} The full shortened URL
 */
function generateShortenedUrl(id) {
    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}#/${id}`;
}

/**
 * Validates a Short ID format
 * @param {string} id - The ID to validate
 * @returns {boolean} True if valid format, false otherwise
 */
function isValidIdFormat(id) {
    // ID should be 4-8 characters, alphanumeric
    return /^[0-9a-zA-Z]{4,8}$/.test(id);
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        extractIdFromHash,
        handleRedirect,
        displayRedirectError,
        generateShortenedUrl,
        isValidIdFormat
    };
}
