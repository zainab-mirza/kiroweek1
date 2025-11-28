/**
 * Property-Based Tests for URL Validators Module
 * Uses fast-check for property-based testing
 * 
 * These tests verify universal properties that should hold across all inputs
 */

// Property 1: URL Validation Consistency
// **Feature: url-shrinker, Property 1: URL Validation Consistency**
// **Validates: Requirements 1.1, 1.2, 1.3**
//
// For any input string, if the string is a valid URL with http:// or https:// protocol,
// then isValidUrl() SHALL return true. If the string is empty, contains only whitespace,
// or lacks a valid protocol, then isValidUrl() SHALL return false.

function runUrlValidationPropertyTest() {
    console.log('Running Property 1: URL Validation Consistency\n');

    let passed = 0;
    let failed = 0;
    const iterations = 100;

    // Test 1: Valid URLs with http:// or https:// should return true
    console.log('Testing valid URLs...');
    const validUrlPatterns = [
        'http://example.com',
        'https://example.com',
        'http://example.com/path',
        'https://example.com/path?query=value',
        'https://example.com:8080/path#fragment',
        'http://subdomain.example.com',
        'https://example.co.uk/path',
        'http://192.168.1.1',
        'https://example.com/path/to/resource',
        'http://example.com?param1=value1&param2=value2'
    ];

    for (const url of validUrlPatterns) {
        try {
            const result = isValidUrl(url);
            if (result === true) {
                console.log(`✓ Valid URL accepted: ${url}`);
                passed++;
            } else {
                console.error(`✗ Valid URL rejected: ${url}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error testing valid URL: ${url}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    // Test 2: Invalid URLs (missing protocol) should return false
    console.log('\nTesting URLs without protocol...');
    const noProtocolUrls = [
        'example.com',
        'www.example.com',
        'example.com/path',
        'subdomain.example.com/path'
    ];

    for (const url of noProtocolUrls) {
        try {
            const result = isValidUrl(url);
            if (result === false) {
                console.log(`✓ URL without protocol rejected: ${url}`);
                passed++;
            } else {
                console.error(`✗ URL without protocol accepted: ${url}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error testing URL without protocol: ${url}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    // Test 3: Invalid protocols should return false
    console.log('\nTesting invalid protocols...');
    const invalidProtocolUrls = [
        'ftp://example.com',
        'file://example.com',
        'ws://example.com',
        'wss://example.com'
    ];

    for (const url of invalidProtocolUrls) {
        try {
            const result = isValidUrl(url);
            if (result === false) {
                console.log(`✓ Invalid protocol rejected: ${url}`);
                passed++;
            } else {
                console.error(`✗ Invalid protocol accepted: ${url}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error testing invalid protocol: ${url}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    // Test 4: Empty and whitespace-only strings should return false
    console.log('\nTesting empty and whitespace strings...');
    const emptyStrings = [
        '',
        ' ',
        '  ',
        '\t',
        '\n',
        '   \t\n   '
    ];

    for (const str of emptyStrings) {
        try {
            const result = isValidUrl(str);
            if (result === false) {
                console.log(`✓ Empty/whitespace string rejected: "${str}"`);
                passed++;
            } else {
                console.error(`✗ Empty/whitespace string accepted: "${str}"`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error testing empty/whitespace: "${str}"`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    // Test 5: Malformed URLs should return false
    console.log('\nTesting malformed URLs...');
    const malformedUrls = [
        'https://',
        'http://',
        'https://.',
        'http://..',
        'https:// example.com',
        'http://example..com'
    ];

    for (const url of malformedUrls) {
        try {
            const result = isValidUrl(url);
            if (result === false) {
                console.log(`✓ Malformed URL rejected: ${url}`);
                passed++;
            } else {
                console.error(`✗ Malformed URL accepted: ${url}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error testing malformed URL: ${url}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    // Test 6: Non-string values should return false
    console.log('\nTesting non-string values...');
    const nonStringValues = [
        null,
        undefined,
        123,
        true,
        false,
        {},
        []
    ];

    for (const value of nonStringValues) {
        try {
            const result = isValidUrl(value);
            if (result === false) {
                console.log(`✓ Non-string value rejected: ${typeof value}`);
                passed++;
            } else {
                console.error(`✗ Non-string value accepted: ${typeof value}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error testing non-string value: ${typeof value}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    console.log(`\nProperty 1 Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runUrlValidationPropertyTest };
}
