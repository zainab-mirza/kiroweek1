/**
 * Unit Tests for Redirect Handler Module
 * Tests redirect logic and hash parsing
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

// Mock window.location for testing
function setupMockLocation(hash = '') {
    global.window = {
        location: {
            hash: hash,
            href: '',
            origin: 'http://localhost',
            pathname: '/index.html'
        }
    };
}

// Test Suite
const redirectHandlerTests = {
    // Test hash extraction
    testExtractIdFromHashValid() {
        setupMockLocation('#/abc123');
        const id = extractIdFromHash();
        assertEqual(id, 'abc123', 'Should extract ID from valid hash');
    },

    testExtractIdFromHashNoHash() {
        setupMockLocation('');
        const id = extractIdFromHash();
        assert(id === null, 'Should return null when no hash');
    },

    testExtractIdFromHashWrongFormat() {
        setupMockLocation('#abc123');
        const id = extractIdFromHash();
        assert(id === null, 'Should return null for wrong format');
    },

    testExtractIdFromHashEmpty() {
        setupMockLocation('#/');
        const id = extractIdFromHash();
        assert(id === null, 'Should return null for empty ID');
    },

    testExtractIdFromHashWhitespace() {
        setupMockLocation('#/   ');
        const id = extractIdFromHash();
        assert(id === null, 'Should return null for whitespace-only ID');
    },

    testExtractIdFromHashWithSpecialChars() {
        setupMockLocation('#/abc-123');
        const id = extractIdFromHash();
        assertEqual(id, 'abc-123', 'Should extract ID with special characters');
    },

    // Test ID format validation
    testIsValidIdFormatValid() {
        const result = isValidIdFormat('abc1');
        assert(result === true, 'Should accept valid 4-char ID');
    },

    testIsValidIdFormatValidLong() {
        const result = isValidIdFormat('abcdef12');
        assert(result === true, 'Should accept valid 8-char ID');
    },

    testIsValidIdFormatTooShort() {
        const result = isValidIdFormat('ab');
        assert(result === false, 'Should reject ID shorter than 4 chars');
    },

    testIsValidIdFormatTooLong() {
        const result = isValidIdFormat('abcdefgh123');
        assert(result === false, 'Should reject ID longer than 8 chars');
    },

    testIsValidIdFormatInvalidChars() {
        const result = isValidIdFormat('abc-123');
        assert(result === false, 'Should reject ID with special characters');
    },

    testIsValidIdFormatNumbers() {
        const result = isValidIdFormat('1234');
        assert(result === true, 'Should accept numeric IDs');
    },

    testIsValidIdFormatMixed() {
        const result = isValidIdFormat('aB1c');
        assert(result === true, 'Should accept mixed case alphanumeric');
    },

    // Test shortened URL generation
    testGenerateShortenedUrl() {
        setupMockLocation('');
        const url = generateShortenedUrl('abc123');
        assert(url.includes('#/abc123'), 'Should include hash with ID');
        assert(url.includes('http://localhost'), 'Should include origin');
    },

    testGenerateShortenedUrlFormat() {
        setupMockLocation('');
        const url = generateShortenedUrl('test1');
        assertEqual(url, 'http://localhost/index.html#/test1', 'Should generate correct format');
    },

    testGenerateShortenedUrlDifferentIds() {
        setupMockLocation('');
        const url1 = generateShortenedUrl('id1');
        const url2 = generateShortenedUrl('id2');
        assert(url1 !== url2, 'Different IDs should generate different URLs');
    }
};

// Run all tests
function runRedirectHandlerTests() {
    console.log('Running Redirect Handler Tests...\n');

    let passed = 0;
    let failed = 0;

    for (const [testName, testFn] of Object.entries(redirectHandlerTests)) {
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

    console.log(`\nRedirect Handler Tests: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runRedirectHandlerTests };
}
