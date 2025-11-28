/**
 * Property-Based Tests for Storage Module
 * Tests storage operations and data persistence
 * 
 * These tests verify universal properties that should hold across all inputs
 */

// Property 4: Mapping Storage Round Trip
// **Feature: url-shrinker, Property 4: Mapping Storage Round Trip**
// **Validates: Requirements 3.1, 3.3, 8.1, 8.3**
//
// For any valid URL that is shortened and stored, retrieving the mapping from
// localStorage using the generated Short ID SHALL return the exact same URL
// that was originally stored.

function runStorageRoundTripPropertyTest() {
    console.log('Running Property 4: Mapping Storage Round Trip\n');

    let passed = 0;
    let failed = 0;
    const iterations = 100;

    // Test data: various URLs to test round-trip
    const testUrls = [
        'https://example.com',
        'https://example.com/path',
        'https://example.com/path?query=value',
        'https://example.com/path?q1=v1&q2=v2',
        'https://example.com/path#fragment',
        'https://example.com:8080/path',
        'https://subdomain.example.com/path',
        'https://example.co.uk/path',
        'http://example.com',
        'https://example.com/very/long/path/to/resource',
        'https://example.com/path?param=' + 'a'.repeat(100),
        'https://example.com/path/with/special/chars/!@#$%',
        'https://example.com/path/with/unicode/café',
        'https://example.com/path/with/numbers/123456789',
        'https://example.com/path/with/dashes-and_underscores'
    ];

    clearAllMappings();

    for (let i = 0; i < iterations; i++) {
        try {
            // Pick a random URL
            const url = testUrls[i % testUrls.length];
            const id = 'test' + i;

            // Save the mapping
            const saveResult = saveMapping(id, url);
            if (!saveResult) {
                console.error(`✗ Failed to save mapping for iteration ${i}`);
                failed++;
                continue;
            }

            // Retrieve the mapping
            const retrievedUrl = getMapping(id);

            // Verify round-trip
            if (retrievedUrl === url) {
                console.log(`✓ Round-trip successful for iteration ${i}: ${url.substring(0, 50)}...`);
                passed++;
            } else {
                console.error(`✗ Round-trip failed for iteration ${i}`);
                console.error(`  Expected: ${url}`);
                console.error(`  Got: ${retrievedUrl}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error in round-trip test iteration ${i}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    console.log(`\nProperty 4 Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Property 5: Duplicate URL Detection
// **Feature: url-shrinker, Property 5: Duplicate URL Detection**
// **Validates: Requirements 1.5, 3.1**
//
// For any URL that has already been shortened and stored, attempting to shorten
// the same URL again SHALL return the existing Short ID instead of generating
// a new one.

function runDuplicateDetectionPropertyTest() {
    console.log('Running Property 5: Duplicate URL Detection\n');

    let passed = 0;
    let failed = 0;
    const iterations = 50;

    const testUrls = [
        'https://example.com',
        'https://example.com/path',
        'https://example.com/path?query=value',
        'https://another.com',
        'https://third.com/resource'
    ];

    clearAllMappings();

    for (let i = 0; i < iterations; i++) {
        try {
            // Pick a URL
            const url = testUrls[i % testUrls.length];

            // First save
            const id1 = 'id' + i + 'a';
            saveMapping(id1, url);

            // Check if URL exists
            const existingId = mappingExists(url);

            // Verify we get the existing ID
            if (existingId === id1) {
                console.log(`✓ Duplicate detection successful for iteration ${i}`);
                passed++;
            } else {
                console.error(`✗ Duplicate detection failed for iteration ${i}`);
                console.error(`  Expected ID: ${id1}`);
                console.error(`  Got ID: ${existingId}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error in duplicate detection test iteration ${i}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    console.log(`\nProperty 5 Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Property 8: Data Persistence
// **Feature: url-shrinker, Property 8: Data Persistence**
// **Validates: Requirements 3.2, 3.4**
//
// For any mapping stored in localStorage, closing and reopening the browser
// window SHALL preserve the mapping, and subsequent retrieval SHALL return
// the same data.

function runDataPersistencePropertyTest() {
    console.log('Running Property 8: Data Persistence\n');

    let passed = 0;
    let failed = 0;
    const iterations = 50;

    const testUrls = [
        'https://example.com',
        'https://example.com/path',
        'https://another.com',
        'https://third.com/resource'
    ];

    clearAllMappings();

    for (let i = 0; i < iterations; i++) {
        try {
            // Save a mapping
            const url = testUrls[i % testUrls.length];
            const id = 'persist' + i;
            saveMapping(id, url);

            // Simulate browser reload by reinitializing storage
            initializeStorage();

            // Retrieve the mapping after "reload"
            const retrievedUrl = getMapping(id);

            // Verify persistence
            if (retrievedUrl === url) {
                console.log(`✓ Data persistence successful for iteration ${i}`);
                passed++;
            } else {
                console.error(`✗ Data persistence failed for iteration ${i}`);
                console.error(`  Expected: ${url}`);
                console.error(`  Got: ${retrievedUrl}`);
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error in data persistence test iteration ${i}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    console.log(`\nProperty 8 Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Property 9: JSON Serialization Integrity
// **Feature: url-shrinker, Property 9: JSON Serialization Integrity**
// **Validates: Requirements 8.1, 8.2, 8.3**
//
// For any mapping object serialized to JSON and stored in localStorage,
// deserializing the JSON SHALL produce an object with identical id, url,
// and timestamp fields.

function runJsonSerializationPropertyTest() {
    console.log('Running Property 9: JSON Serialization Integrity\n');

    let passed = 0;
    let failed = 0;
    const iterations = 100;

    const testUrls = [
        'https://example.com',
        'https://example.com/path?query=value',
        'https://example.com/path#fragment',
        'https://another.com/resource',
        'https://third.com/very/long/path/to/resource'
    ];

    clearAllMappings();

    for (let i = 0; i < iterations; i++) {
        try {
            // Create and save a mapping
            const url = testUrls[i % testUrls.length];
            const id = 'json' + i;
            const beforeTime = Date.now();
            saveMapping(id, url);
            const afterTime = Date.now();

            // Get all mappings (which deserializes from JSON)
            const mappings = getAllMappings();
            const mapping = mappings.find(m => m.id === id);

            // Verify all fields are present and correct
            if (!mapping) {
                console.error(`✗ Mapping not found after serialization for iteration ${i}`);
                failed++;
                continue;
            }

            let isValid = true;

            if (mapping.id !== id) {
                console.error(`✗ ID mismatch for iteration ${i}: expected ${id}, got ${mapping.id}`);
                isValid = false;
            }

            if (mapping.url !== url) {
                console.error(`✗ URL mismatch for iteration ${i}: expected ${url}, got ${mapping.url}`);
                isValid = false;
            }

            if (typeof mapping.timestamp !== 'number' || mapping.timestamp < beforeTime || mapping.timestamp > afterTime) {
                console.error(`✗ Timestamp invalid for iteration ${i}: ${mapping.timestamp}`);
                isValid = false;
            }

            if (isValid) {
                console.log(`✓ JSON serialization integrity verified for iteration ${i}`);
                passed++;
            } else {
                failed++;
            }
        } catch (error) {
            console.error(`✗ Error in JSON serialization test iteration ${i}`);
            console.error(`  ${error.message}`);
            failed++;
        }
    }

    console.log(`\nProperty 9 Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Run all storage property tests
function runAllStoragePropertyTests() {
    console.log('='.repeat(60));
    console.log('Running All Storage Property-Based Tests');
    console.log('='.repeat(60) + '\n');

    const results = [];

    results.push(runStorageRoundTripPropertyTest());
    console.log();
    results.push(runDuplicateDetectionPropertyTest());
    console.log();
    results.push(runDataPersistencePropertyTest());
    console.log();
    results.push(runJsonSerializationPropertyTest());

    console.log('\n' + '='.repeat(60));
    const allPassed = results.every(r => r === true);
    if (allPassed) {
        console.log('All Storage Property Tests PASSED');
    } else {
        console.log('Some Storage Property Tests FAILED');
    }
    console.log('='.repeat(60));

    return allPassed;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        runStorageRoundTripPropertyTest,
        runDuplicateDetectionPropertyTest,
        runDataPersistencePropertyTest,
        runJsonSerializationPropertyTest,
        runAllStoragePropertyTests
    };
}
