/**
 * UI Controller Module
 * Manages user interface interactions and DOM updates
 */

/**
 * Initializes the UI and sets up event listeners
 */
function initializeUI() {
    const urlInput = document.getElementById('urlInput');
    const shortenBtn = document.getElementById('shortenBtn');

    if (!urlInput || !shortenBtn) {
        console.error('Required UI elements not found');
        return;
    }

    // Bind shorten button click
    shortenBtn.addEventListener('click', handleShortenClick);

    // Allow Enter key to trigger shorten
    urlInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleShortenClick();
        }
    });

    // Bind copy button
    const copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', handleCopyClick);
    }

    // Focus input on load
    urlInput.focus();
}

/**
 * Handles the shorten button click
 */
function handleShortenClick() {
    const urlInput = document.getElementById('urlInput');
    const errorMessage = document.getElementById('errorMessage');

    if (!urlInput || !errorMessage) {
        console.error('Required UI elements not found');
        return;
    }

    // Get and sanitize input
    const inputUrl = urlInput.value.trim();

    // Clear previous error
    errorMessage.textContent = '';

    // Validate URL
    const validationError = getValidationError(inputUrl);
    if (validationError) {
        displayError(validationError);
        return;
    }

    // Check if URL already exists
    const existingId = mappingExists(inputUrl);
    let shortId;

    if (existingId) {
        // Use existing ID
        shortId = existingId;
    } else {
        // Generate new ID
        shortId = generateId();

        // Save mapping to storage
        const saved = saveMapping(shortId, inputUrl);
        if (!saved) {
            displayError('Failed to save URL. Please check your browser storage settings.');
            return;
        }
    }

    // Display result
    const shortenedUrl = generateShortenedUrl(shortId);
    displayResult(shortId, shortenedUrl);

    // Clear input
    urlInput.value = '';
    urlInput.focus();
}

/**
 * Displays the shortened URL result
 * @param {string} id - The Short ID
 * @param {string} shortenedUrl - The full shortened URL
 */
function displayResult(id, shortenedUrl) {
    const resultSection = document.getElementById('resultSection');
    const shortenedUrlInput = document.getElementById('shortenedUrl');
    const copyFeedback = document.getElementById('copyFeedback');

    if (!resultSection || !shortenedUrlInput) {
        console.error('Result section elements not found');
        return;
    }

    // Set the shortened URL
    shortenedUrlInput.value = shortenedUrl;

    // Clear previous feedback
    if (copyFeedback) {
        copyFeedback.textContent = '';
    }

    // Show result section
    resultSection.classList.remove('hidden');

    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Displays an error message
 * @param {string} message - The error message to display
 */
function displayError(message) {
    const errorMessage = document.getElementById('errorMessage');

    if (!errorMessage) {
        console.error('Error message element not found');
        return;
    }

    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

/**
 * Handles the copy button click
 */
function handleCopyClick() {
    const shortenedUrlInput = document.getElementById('shortenedUrl');
    const copyFeedback = document.getElementById('copyFeedback');

    if (!shortenedUrlInput) {
        console.error('Shortened URL input not found');
        return;
    }

    const urlText = shortenedUrlInput.value;

    // Copy to clipboard
    copyToClipboard(urlText);

    // Show feedback
    if (copyFeedback) {
        copyFeedback.textContent = '✓ Copied to clipboard!';
        copyFeedback.style.color = '#27ae60';

        // Clear feedback after 3 seconds
        setTimeout(() => {
            copyFeedback.textContent = '';
        }, 3000);
    }
}

/**
 * Copies text to clipboard
 * @param {string} text - The text to copy
 * @returns {boolean} True if successful, false otherwise
 */
function copyToClipboard(text) {
    try {
        // Try modern Clipboard API first
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch((error) => {
                console.error('Clipboard API failed:', error);
                fallbackCopyToClipboard(text);
            });
            return true;
        } else {
            // Fallback for older browsers
            return fallbackCopyToClipboard(text);
        }
    } catch (error) {
        console.error('Error copying to clipboard:', error);
        return false;
    }
}

/**
 * Fallback method for copying to clipboard (older browsers)
 * @param {string} text - The text to copy
 * @returns {boolean} True if successful, false otherwise
 */
function fallbackCopyToClipboard(text) {
    try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);

        textarea.select();
        const success = document.execCommand('copy');

        document.body.removeChild(textarea);

        return success;
    } catch (error) {
        console.error('Fallback copy failed:', error);
        return false;
    }
}

/**
 * Clears the UI and resets to initial state
 */
function clearUI() {
    const urlInput = document.getElementById('urlInput');
    const errorMessage = document.getElementById('errorMessage');
    const resultSection = document.getElementById('resultSection');

    if (urlInput) {
        urlInput.value = '';
        urlInput.focus();
    }

    if (errorMessage) {
        errorMessage.textContent = '';
    }

    if (resultSection) {
        resultSection.classList.add('hidden');
    }
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeUI,
        handleShortenClick,
        displayResult,
        displayError,
        handleCopyClick,
        copyToClipboard,
        fallbackCopyToClipboard,
        clearUI
    };
}
