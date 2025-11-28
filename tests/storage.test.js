/**
 * Unit Tests for Storage Module
 * Tests localStorage operations and data persistence
 */

// Simple assertion helper
function assert(condition, message) {
    if (!condition) {
        throw new Error(`Assertion failed: ${message}`);
    }
}

function assertEqual(actual, expected, message) {
    if (actual !== expected) {
        throw new Error(`Assertion failed: ${message}\nExpected: ${expected}\nActual: ${actual}`);
    }
}

function assertArrayEqual(actual, expected, message) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`Assertion failed: ${message}\nExpected: ${JSON.stringify(expected)}\nActual: ${JSON.stringify(actual)}`);
    }
}

// Test Suite
const storageTests = {
    // Test initialization
    testInitializeStorageCreatesEmptyStorage() {
        clearAllMappings();
        initializeStorage();
        const count = getMappingCount();
        assertEqual(count, 0, 'Should initialize with empty mappings');
    },

    testInitializeStoragePreservesExistingData() {
        clearAllMappings();
        saveMapping('test1', 'https://example.com');
        initializeStorage();
        const count = getMappingCount();
        assertEqual(count, 1, 'Should preserve existing mappings');
    },

    // Test saving mappings
    testSaveMappingStoresData() {
        clearAllMappings();
        const result = saveMapping('abc1', 'https://example.com');
        assert(result === true, 'Should return true on successful save');
    },

    testSaveMappingIncreasesMappingCount() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        const count = getMappingCount();
        assertEqual(count, 1, 'Should increase mapping count');
    },

    testSaveMultipleMappings() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        saveMapping('def2', 'https://another.com');
        saveMapping('ghi3', 'https://third.com');
        const count = getMappingCount();
        assertEqual(count, 3, 'Should store multiple mappings');
    },

    // Test retrieving mappings
    testGetMappingReturnsCorrectUrl() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        const url = getMapping('abc1');
        assertEqual(url, 'https://example.com', 'Should return correct URL');
    },

    testGetMappingReturnsNullForNonexistent() {
        clearAllMappings();
        const url = getMapping('nonexistent');
        assert(url === null, 'Should return null for nonexistent ID');
    },

    testGetMappingWithMultipleMappings() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        saveMapping('def2', 'https://another.com');
        const url1 = getMapping('abc1');
        const url2 = getMapping('def2');
        assertEqual(url1, 'https://example.com', 'Should retrieve first mapping');
        assertEqual(url2, 'https://another.com', 'Should retrieve second mapping');
    },

    // Test getting all mappings
    testGetAllMappingsReturnsArray() {
        clearAllMappings();
        const mappings = getAllMappings();
        assert(Array.isArray(mappings), 'Should return an array');
    },

    testGetAllMappingsReturnsEmptyArray() {
        clearAllMappings();
        const mappings = getAllMappings();
        assertEqual(mappings.length, 0, 'Should return empty array when no mappings');
    },

    testGetAllMappingsReturnsAllMappings() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        saveMapping('def2', 'https://another.com');
        const mappings = getAllMappings();
        assertEqual(mappings.length, 2, 'Should return all mappings');
    },

    testGetAllMappingsIncludesMetadata() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        const mappings = getAllMappings();
        const mapping = mappings[0];
        assert(mapping.id !== undefined, 'Should include id');
        assert(mapping.url !== undefined, 'Should include url');
        assert(mapping.timestamp !== undefined, 'Should include timestamp');
    },

    // Test duplicate detection
    testMappingExistsReturnsFalseForNew() {
        clearAllMappings();
        const exists = mappingExists('https://example.com');
        assert(exists === null, 'Should return null for new URL');
    },

    testMappingExistsReturnsTrueForExisting() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        const exists = mappingExists('https://example.com');
        assertEqual(exists, 'abc1', 'Should return existing ID');
    },

    testMappingExistsWithMultipleMappings() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        saveMapping('def2', 'https://another.com');
        const exists1 = mappingExists('https://example.com');
        const exists2 = mappingExists('https://another.com');
        const exists3 = mappingExists('https://notfound.com');
        assertEqual(exists1, 'abc1', 'Should find first URL');
        assertEqual(exists2, 'def2', 'Should find second URL');
        assert(exists3 === null, 'Should return null for missing URL');
    },

    // Test clearing mappings
    testClearAllMappingsRemovesData() {
        saveMapping('abc1', 'https://example.com');
        clearAllMappings();
        const count = getMappingCount();
        assertEqual(count, 0, 'Should clear all mappings');
    },

    // Test localStorage availability
    testIsLocalStorageAvailable() {
        const available = isLocalStorageAvailable();
        assert(typeof available === 'boolean', 'Should return boolean');
    },

    // Test data persistence
    testMappingPersistsAfterRetrieval() {
        clearAllMappings();
        saveMapping('abc1', 'https://example.com');
        const url1 = getMapping('abc1');
        const url2 = getMapping('abc1');
        assertEqual(url1, url2, 'Should return same URL on multiple retrievals');
    },

    // Test timestamp metadata
    testMappingIncludesTimestamp() {
        clearAllMappings();
        const beforeTime = Date.now();
        saveMapping('abc1', 'https://example.com');
        const afterTime = Date.now();
        const mappings = getAllMappings();
        const mapping = mappings[0];
        assert(mapping.timestamp >= beforeTime, 'Timestamp should be after save start');
        assert(mapping.timestamp <= afterTime, 'Timestamp should be before save end');
    },

    // Test edge cases
    testSaveMappingWithSpecialCharactersInUrl() {
        clearAllMappings();
        const url = 'https://example.com/path?param=value&other=123#section';
        saveMapping('abc1', url);
        const retrieved = getMapping('abc1');
        assertEqual(retrieved, url, 'Should preserve special characters in URL');
    },

    testSaveMappingWithLongUrl() {
        clearAllMappings();
        const longUrl = 'https://example.com/' + 'a'.repeat(1000);
        saveMapping('abc1', longUrl);
        const retrieved = getMapping('abc1');
        assertEqual(retrieved, longUrl, 'Should handle long URLs');
    },

    testGetMappingCountAccuracy() {
        clearAllMappings();
        assertEqual(getMappingCount(), 0, 'Should start at 0');
        saveMapping('abc1', 'https://example.com');
        assertEqual(getMappingCount(), 1, 'Should be 1 after first save');
        saveMapping('def2', 'https://another.com');
        assertEqual(getMappingCount(), 2, 'Should be 2 after second save');
    }
};

// Run all tests
function runStorageTests() {
    console.log('Running Storage Tests...\n');

    let passed = 0;
    let failed = 0;

    for (const [testName, testFn] of Object.entries(storageTests)) {
        try {
            testFn();
            console.log(`✓ ${testName}`);
            passed++;
        } catch (error) {
            console.error(`✗ ${testName}`);
            console.error(`  ${error.message}\n`);
            failed++;
        }
    }

    console.log(`\nStorage Tests: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runStorageTests };
}
