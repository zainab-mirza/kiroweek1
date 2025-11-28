/**
 * Storage Management Module
 * Manages localStorage operations for URL mappings
 */

// Storage key for all mappings
const STORAGE_KEY = 'urlShrinker_mappings';

/**
 * Initializes storage by loading existing data from localStorage
 * Validates data integrity and reinitializes if corrupted
 * 
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.5
 */
function initializeStorage() {
    try {
        // Check if localStorage is available
        if (!isLocalStorageAvailable()) {
            console.warn('localStorage is not available');
            return;
        }

        // Try to load existing data
        const storedData = localStorage.getItem(STORAGE_KEY);

        if (storedData === null) {
            // No existing data, create new storage structure
            const initialData = {
                mappings: [],
                counter: 0
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
            console.log('Storage initialized with empty mappings');
        } else {
            // Validate existing data
            try {
                const data = JSON.parse(storedData);
                validateStorageStructure(data);
                console.log('Storage loaded successfully');
            } catch (error) {
                console.error('Storage data corrupted, reinitializing:', error);
                // Reinitialize storage if data is corrupted
                const initialData = {
                    mappings: [],
                    counter: 0
                };
                localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
            }
        }
    } catch (error) {
        console.error('Error initializing storage:', error);
    }
}

/**
 * Checks if localStorage is available
 * @returns {boolean} True if localStorage is available, false otherwise
 */
function isLocalStorageAvailable() {
    try {
        const test = '__localStorage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * Validates the storage data structure
 * @param {object} data - The data to validate
 * @throws {Error} If data structure is invalid
 */
function validateStorageStructure(data) {
    if (!data || typeof data !== 'object') {
        throw new Error('Storage data must be an object');
    }

    if (!Array.isArray(data.mappings)) {
        throw new Error('Storage mappings must be an array');
    }

    if (typeof data.counter !== 'number') {
        throw new Error('Storage counter must be a number');
    }

    // Validate each mapping
    for (const mapping of data.mappings) {
        if (!mapping.id || typeof mapping.id !== 'string') {
            throw new Error('Each mapping must have a valid id');
        }
        if (!mapping.url || typeof mapping.url !== 'string') {
            throw new Error('Each mapping must have a valid url');
        }
        if (typeof mapping.timestamp !== 'number') {
            throw new Error('Each mapping must have a valid timestamp');
        }
    }
}

/**
 * Gets the current storage data
 * @returns {object|null} Storage data or null if unavailable
 */
function getStorageData() {
    try {
        if (!isLocalStorageAvailable()) {
            return null;
        }

        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData === null) {
            return null;
        }

        return JSON.parse(storedData);
    } catch (error) {
        console.error('Error reading storage:', error);
        return null;
    }
}

/**
 * Saves storage data to localStorage
 * @param {object} data - The data to save
 * @returns {boolean} True if successful, false otherwise
 */
function saveStorageData(data) {
    try {
        if (!isLocalStorageAvailable()) {
            console.error('localStorage is not available');
            return false;
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving storage:', error);
        return false;
    }
}

/**
 * Saves a mapping (Short ID → Long URL) to storage
 * @param {string} id - The Short ID
 * @param {string} url - The Long URL
 * @returns {boolean} True if successful, false otherwise
 * 
 * Requirements: 3.1, 3.3
 */
function saveMapping(id, url) {
    try {
        const data = getStorageData();
        if (data === null) {
            console.error('Cannot save mapping: storage unavailable');
            return false;
        }

        // Create new mapping with timestamp
        const mapping = {
            id: id,
            url: url,
            timestamp: Date.now()
        };

        // Add to mappings array
        data.mappings.push(mapping);

        // Save back to storage
        return saveStorageData(data);
    } catch (error) {
        console.error('Error saving mapping:', error);
        return false;
    }
}

/**
 * Retrieves a mapping by Short ID
 * @param {string} id - The Short ID to look up
 * @returns {string|null} The Long URL if found, null otherwise
 * 
 * Requirements: 3.1, 3.3
 */
function getMapping(id) {
    try {
        const data = getStorageData();
        if (data === null) {
            return null;
        }

        // Find mapping with matching ID
        const mapping = data.mappings.find(m => m.id === id);
        return mapping ? mapping.url : null;
    } catch (error) {
        console.error('Error retrieving mapping:', error);
        return null;
    }
}

/**
 * Retrieves all stored mappings
 * @returns {Array} Array of mapping objects with id, url, and timestamp
 * 
 * Requirements: 3.1, 3.3
 */
function getAllMappings() {
    try {
        const data = getStorageData();
        if (data === null) {
            return [];
        }

        // Return copy of mappings array
        return data.mappings.map(m => ({
            id: m.id,
            url: m.url,
            timestamp: m.timestamp
        }));
    } catch (error) {
        console.error('Error retrieving all mappings:', error);
        return [];
    }
}

/**
 * Checks if a URL has already been shortened
 * @param {string} url - The URL to check
 * @returns {string|null} The existing Short ID if found, null otherwise
 * 
 * Requirements: 1.5, 3.1
 */
function mappingExists(url) {
    try {
        const data = getStorageData();
        if (data === null) {
            return null;
        }

        // Find mapping with matching URL
        const mapping = data.mappings.find(m => m.url === url);
        return mapping ? mapping.id : null;
    } catch (error) {
        console.error('Error checking mapping existence:', error);
        return null;
    }
}

/**
 * Clears all stored mappings (useful for testing)
 * @returns {boolean} True if successful, false otherwise
 */
function clearAllMappings() {
    try {
        if (!isLocalStorageAvailable()) {
            return false;
        }

        const initialData = {
            mappings: [],
            counter: 0
        };
        return saveStorageData(initialData);
    } catch (error) {
        console.error('Error clearing mappings:', error);
        return false;
    }
}

/**
 * Gets the number of stored mappings
 * @returns {number} Number of mappings
 */
function getMappingCount() {
    try {
        const data = getStorageData();
        return data ? data.mappings.length : 0;
    } catch (error) {
        console.error('Error getting mapping count:', error);
        return 0;
    }
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeStorage,
        saveMapping,
        getMapping,
        getAllMappings,
        mappingExists,
        clearAllMappings,
        getMappingCount,
        isLocalStorageAvailable,
        getStorageData,
        saveStorageData
    };
}
