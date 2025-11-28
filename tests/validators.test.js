/**
 * Unit Tests for URL Validators Module
 * Tests URL validation logic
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

// Test Suite
const validatorTests = {
    // Test valid URLs
    testValidHttpUrl() {
        const result = isValidUrl('http://example.com');
        assert(result === true, 'Should accept http:// URLs');
    },

    testValidHttpsUrl() {
        const result = isValidUrl('https://example.com');
        assert(result === true, 'Should accept https:// URLs');
    },

    testValidUrlWithPath() {
        const result = isValidUrl('https://example.com/path/to/page');
        assert(result === true, 'Should accept URLs with paths');
    },

    testValidUrlWithQuery() {
        const result = isValidUrl('https://example.com/page?param=value');
        assert(result === true, 'Should accept URLs with query parameters');
    },

    testValidUrlWithFragment() {
        const result = isValidUrl('https://example.com/page#section');
        assert(result === true, 'Should accept URLs with fragments');
    },

    testValidUrlWithPort() {
        const result = isValidUrl('https://example.com:8080/page');
        assert(result === true, 'Should accept URLs with port numbers');
    },

    // Test invalid URLs
    testEmptyString() {
        const result = isValidUrl('');
        assert(result === false, 'Should reject empty strings');
    },

    testWhitespaceOnly() {
        const result = isValidUrl('   ');
        assert(result === false, 'Should reject whitespace-only strings');
    },

    testMissingProtocol() {
        const result = isValidUrl('example.com');
        assert(result === false, 'Should reject URLs without protocol');
    },

    testInvalidProtocol() {
        const result = isValidUrl('ftp://example.com');
        assert(result === false, 'Should reject non-http/https protocols');
    },

    testMalformedUrl() {
        const result = isValidUrl('https://');
        assert(result === false, 'Should reject malformed URLs');
    },

    testNullValue() {
        const result = isValidUrl(null);
        assert(result === false, 'Should reject null values');
    },

    testUndefinedValue() {
        const result = isValidUrl(undefined);
        assert(result === false, 'Should reject undefined values');
    },

    testNumberValue() {
        const result = isValidUrl(123);
        assert(result === false, 'Should reject non-string values');
    },

    // Test sanitization
    testSanitizeUrlWithWhitespace() {
        const result = sanitizeUrl('  https://example.com  ');
        assertEqual(result, 'https://example.com', 'Should trim whitespace');
    },

    testSanitizeUrlNoWhitespace() {
        const result = sanitizeUrl('https://example.com');
        assertEqual(result, 'https://example.com', 'Should not modify URLs without whitespace');
    },

    // Test validation error messages
    testErrorMessageEmpty() {
        const result = getValidationError('');
        assertEqual(result, 'URL cannot be empty', 'Should return empty error message');
    },

    testErrorMessageWhitespace() {
        const result = getValidationError('   ');
        assertEqual(result, 'URL cannot be empty', 'Should return empty error for whitespace');
    },

    testErrorMessageInvalid() {
        const result = getValidationError('not a url');
        assertEqual(result, 'Please enter a valid URL (http:// or https://)', 'Should return invalid URL error');
    },

    testErrorMessageValid() {
        const result = getValidationError('https://example.com');
        assert(result === null, 'Should return null for valid URLs');
    }
};

// Run all tests
function runValidatorTests() {
    console.log('Running Validator Tests...\n');

    let passed = 0;
    let failed = 0;

    for (const [testName, testFn] of Object.entries(validatorTests)) {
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

    console.log(`\nValidator Tests: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runValidatorTests };
}
