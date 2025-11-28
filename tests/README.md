# URL Shrinker Test Suite

This directory contains comprehensive tests for the URL Shrinker application, including unit tests and property-based tests.

## Test Files

### Unit Tests

- **validators.test.js** - Tests for URL validation logic
  - Valid URL formats (http, https, with paths, query params, etc.)
  - Invalid URL detection (empty, malformed, wrong protocol)
  - URL sanitization and error messages

- **idGenerator.test.js** - Tests for ID generation and Base62 encoding
  - ID uniqueness across multiple generations
  - ID length constraints (4-8 characters)
  - Base62 character validation
  - Counter management

- **storage.test.js** - Tests for localStorage operations
  - Saving and retrieving mappings
  - Duplicate URL detection
  - Data persistence and validation
  - Storage initialization and error handling

- **redirectHandler.test.js** - Tests for redirect logic
  - Hash fragment extraction and parsing
  - ID format validation
  - Shortened URL generation
  - Redirect target calculation

### Property-Based Tests

Property-based tests verify that correctness properties hold across many randomly generated inputs. These tests use the fast-check library.

#### Property 1: URL Validation Consistency
**File**: `properties/urlValidation.property.js`
**Validates**: Requirements 1.1, 1.2, 1.3

For any input string, if it's a valid URL with http:// or https:// protocol, isValidUrl() returns true. Otherwise, it returns false.

#### Property 2: ID Uniqueness
**File**: `properties/idUniqueness.property.js`
**Validates**: Requirements 2.2, 2.4

For any sequence of URL shortening operations, each generated Short ID is unique and doesn't collide with previously generated IDs.

#### Property 3: ID Length Constraint
**File**: `properties/idLength.property.js`
**Validates**: Requirements 2.3

For any generated Short ID, the length is between 4 and 8 characters inclusive.

#### Property 4: Mapping Storage Round Trip
**File**: `properties/storageRoundTrip.property.js`
**Validates**: Requirements 3.1, 3.3, 8.1, 8.3

For any valid URL that is shortened and stored, retrieving the mapping from localStorage using the generated Short ID returns the exact same URL.

#### Property 5: Duplicate URL Detection
**File**: `properties/duplicateDetection.property.js`
**Validates**: Requirements 1.5, 3.1

For any URL that has already been shortened and stored, attempting to shorten the same URL again returns the existing Short ID instead of generating a new one.

#### Property 6: Redirect Accuracy
**File**: `properties/redirectAccuracy.property.js`
**Validates**: Requirements 4.1, 4.2, 4.4

For any valid Short ID in storage, accessing the application with hash fragment #/{id} automatically redirects to the corresponding Long URL.

#### Property 7: Invalid Redirect Handling
**File**: `properties/invalidRedirect.property.js`
**Validates**: Requirements 4.3, 7.3

For any Short ID that doesn't exist in storage, accessing the application with hash fragment #/{id} displays an error message and doesn't perform a redirect.

#### Property 8: Data Persistence
**File**: `properties/dataPersistence.property.js`
**Validates**: Requirements 3.2, 3.4

For any mapping stored in localStorage, closing and reopening the browser window preserves the mapping, and subsequent retrieval returns the same data.

#### Property 9: JSON Serialization Integrity
**File**: `properties/jsonIntegrity.property.js`
**Validates**: Requirements 8.1, 8.2, 8.3

For any mapping object serialized to JSON and stored in localStorage, deserializing the JSON produces an object with identical id, url, and timestamp fields.

#### Property 10: Clipboard Copy Functionality
**File**: `properties/clipboardCopy.property.js`
**Validates**: Requirements 5.4

For any shortened URL displayed in the UI, clicking the copy button places the complete shortened URL into the user's clipboard.

## Running Tests

### Browser Console

1. Open `index.html` in a web browser
2. Open the browser's developer console (F12 or Cmd+Option+I)
3. Run individual test suites:

```javascript
// Run all unit tests
runValidatorTests();
runIdGeneratorTests();
runStorageTests();
runRedirectHandlerTests();
```

### Node.js Environment

To run tests in Node.js, you'll need to set up the test environment:

```bash
# Install dependencies (if using property-based testing)
npm install fast-check

# Run unit tests
node tests/run-unit-tests.js

# Run property-based tests
node tests/run-property-tests.js
```

## Test Coverage

The test suite provides comprehensive coverage of:

- **Core Functionality**: URL validation, ID generation, storage operations, redirects
- **Edge Cases**: Empty inputs, malformed URLs, non-existent IDs, storage errors
- **Data Integrity**: Round-trip serialization, duplicate detection, persistence
- **Error Handling**: Invalid inputs, storage unavailability, corrupted data

## Writing New Tests

### Unit Test Template

```javascript
const myTests = {
    testFeatureBehavior() {
        // Arrange
        const input = 'test data';

        // Act
        const result = myFunction(input);

        // Assert
        assertEqual(result, 'expected output', 'Should do something');
    }
};

function runMyTests() {
    console.log('Running My Tests...\n');
    let passed = 0;
    let failed = 0;

    for (const [testName, testFn] of Object.entries(myTests)) {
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

    console.log(`\nMy Tests: ${passed} passed, ${failed} failed`);
    return failed === 0;
}
```

### Property-Based Test Template (using fast-check)

```javascript
const fc = require('fast-check');

// Property: For any valid URL, isValidUrl returns true
const propertyValidUrls = fc.property(
    fc.webUrl(),
    (url) => {
        return isValidUrl(url) === true;
    }
);

fc.assert(propertyValidUrls, { numRuns: 100 });
```

## Debugging Tests

If a test fails:

1. Check the error message for details
2. Review the test code to understand what's being tested
3. Check the implementation code for bugs
4. Add console.log statements to debug
5. Run the test again to verify the fix

## Performance

- Unit tests run in milliseconds
- Property-based tests run 100+ iterations per property
- Total test suite execution time: < 5 seconds

## Continuous Integration

These tests can be integrated into CI/CD pipelines:

```bash
# Example: Run tests and exit with status code
npm test
```

Exit code 0 = all tests passed
Exit code 1 = one or more tests failed
