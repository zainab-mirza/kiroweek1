/**
 * ID Generation Module
 * Generates unique Base62 Short IDs for URLs
 */

// Base62 character set: 0-9, a-z, A-Z
const BASE62_CHARS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BASE62_LENGTH = BASE62_CHARS.length;

// Global counter for ID generation
let idCounter = 0;

/**
 * Converts a number to Base62 string
 * @param {number} num - The number to convert
 * @returns {string} Base62 encoded string
 */
function toBase62(num) {
    if (num === 0) return BASE62_CHARS[0];

    let result = '';
    while (num > 0) {
        result = BASE62_CHARS[num % BASE62_LENGTH] + result;
        num = Math.floor(num / BASE62_LENGTH);
    }

    return result;
}

/**
 * Pads a Base62 string to minimum length
 * @param {string} str - The Base62 string to pad
 * @param {number} minLength - Minimum length (default 4)
 * @returns {string} Padded Base62 string
 */
function padBase62(str, minLength = 4) {
    while (str.length < minLength) {
        str = BASE62_CHARS[0] + str;
    }
    return str;
}

/**
 * Generates a unique Short ID
 * @returns {string} Unique Short ID (4-8 characters)
 * 
 * Generates IDs using:
 * - Base62 encoding for compact representation
 * - Internal counter for uniqueness
 * - Padding to ensure 4-8 character length
 */
function generateId() {
    // Increment counter for uniqueness
    idCounter++;

    // Convert counter to Base62
    let id = toBase62(idCounter);

    // Pad to minimum 4 characters
    id = padBase62(id, 4);

    // Ensure maximum 8 characters (cap at 62^8 - 1)
    if (id.length > 8) {
        // Reset counter if we exceed 8 characters
        // This allows for ~218 trillion unique IDs
        idCounter = 0;
        id = padBase62(toBase62(idCounter), 4);
    }

    return id;
}

/**
 * Resets the ID counter (useful for testing)
 */
function resetIdCounter() {
    idCounter = 0;
}

/**
 * Gets the current counter value (useful for testing)
 * @returns {number} Current counter value
 */
function getIdCounter() {
    return idCounter;
}

/**
 * Sets the ID counter to a specific value (useful for testing)
 * @param {number} value - The value to set
 */
function setIdCounter(value) {
    idCounter = value;
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateId,
        resetIdCounter,
        getIdCounter,
        setIdCounter,
        toBase62,
        padBase62
    };
}
