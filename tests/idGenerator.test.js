/**
 * Unit Tests for ID Generator Module
 * Tests ID generation and Base62 encoding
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
const idGeneratorTests = {
    // Test ID generation
    testGenerateIdReturnsString() {
        resetIdCounter();
        const id = generateId();
        assert(typeof id === 'string', 'Should return a string');
    },

    testGenerateIdLength() {
        resetIdCounter();
        const id = generateId();
        assert(id.length >= 4 && id.length <= 8, `ID length should be 4-8, got ${id.length}`);
    },

    testGenerateIdUniqueness() {
        resetIdCounter();
        const ids = new Set();
        for (let i = 0; i < 100; i++) {
            const id = generateId();
            assert(!ids.has(id), `Generated duplicate ID: ${id}`);
            ids.add(id);
        }
    },

    testGenerateIdBase62Characters() {
        resetIdCounter();
        const validChars = /^[0-9a-zA-Z]+$/;
        for (let i = 0; i < 50; i++) {
            const id = generateId();
            assert(validChars.test(id), `ID contains invalid characters: ${id}`);
        }
    },

    testGenerateIdIncremental() {
        resetIdCounter();
        const id1 = generateId();
        const id2 = generateId();
        assert(id1 !== id2, 'Sequential IDs should be different');
    },

    // Test Base62 conversion
    testToBase62Zero() {
        const result = toBase62(0);
        assertEqual(result, '0', 'Should convert 0 to "0"');
    },

    testToBase62One() {
        const result = toBase62(1);
        assertEqual(result, '1', 'Should convert 1 to "1"');
    },

    testToBase62LargeNumber() {
        const result = toBase62(3843);
        assert(result.length > 0, 'Should convert large numbers');
        assert(/^[0-9a-zA-Z]+$/.test(result), 'Should use Base62 characters');
    },

    // Test padding
    testPadBase62MinLength() {
        const result = padBase62('1', 4);
        assertEqual(result.length, 4, 'Should pad to minimum length');
        assert(result.endsWith('1'), 'Should preserve original value');
    },

    testPadBase62AlreadyLong() {
        const result = padBase62('abcdef', 4);
        assertEqual(result, 'abcdef', 'Should not truncate longer strings');
    },

    testPadBase62DefaultLength() {
        const result = padBase62('1');
        assertEqual(result.length, 4, 'Should use default minimum length of 4');
    },

    // Test counter management
    testResetIdCounter() {
        setIdCounter(100);
        resetIdCounter();
        assertEqual(getIdCounter(), 0, 'Should reset counter to 0');
    },

    testSetIdCounter() {
        setIdCounter(42);
        assertEqual(getIdCounter(), 42, 'Should set counter to specified value');
    },

    testGetIdCounter() {
        resetIdCounter();
        generateId();
        const counter = getIdCounter();
        assert(counter > 0, 'Counter should increment after ID generation');
    },

    // Test ID format consistency
    testIdFormatConsistency() {
        resetIdCounter();
        const ids = [];
        for (let i = 0; i < 20; i++) {
            ids.push(generateId());
        }

        // All IDs should be 4-8 characters
        for (const id of ids) {
            assert(id.length >= 4 && id.length <= 8, `ID out of range: ${id}`);
        }

        // All IDs should be unique
        const uniqueIds = new Set(ids);
        assertEqual(uniqueIds.size, ids.length, 'All IDs should be unique');
    }
};

// Run all tests
function runIdGeneratorTests() {
    console.log('Running ID Generator Tests...\n');

    let passed = 0;
    let failed = 0;

    for (const [testName, testFn] of Object.entries(idGeneratorTests)) {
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

    console.log(`\nID Generator Tests: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runIdGeneratorTests };
}
