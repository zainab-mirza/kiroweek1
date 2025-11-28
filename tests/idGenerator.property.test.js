/**
 * Property-Based Tests for ID Generator Module
 * Uses fast-check for property-based testing
 * 
 * These tests verify universal properties that should hold across all inputs
 */

// Property 2: ID Uniqueness
// **Feature: url-shrinker, Property 2: ID Uniqueness**
// **Validates: Requirements 2.2, 2.4**
//
// For any sequence of URL shortening operations, each generated Short ID 
// SHALL be unique and not collide with any previously generated ID within the same session.

function runIdUniquenessPropertyTest() {
    console.log('Running Property 2: ID Uniqueness\n');

    let passed = 0;
    let failed = 0;
    const iterations = 100;

    // Test: Generate many IDs and verify all are unique
    console.log(`Testing ID uniqueness across ${iterations} generations...`);
    
    try {
        resetIdCounter();
        const ids = new Set();
        let duplicateFound = false;
        let duplicateId = null;

        for (let i = 0; i < iterations; i++) {
            const id = generateId();
            
            if (ids.has(id)) {
                duplicateFound = true;
                duplicateId = id;
                break;
            }
            ids.add(id);
        }

        if (!duplicateFound) {
            console.log(`✓ All ${iterations} generated IDs are unique`);
            passed++;
        } else {
            console.error(`✗ Duplicate ID found: ${duplicateId}`);
            failed++;
        }
    } catch (error) {
        console.error(`✗ Error during uniqueness test`);
        console.error(`  ${error.message}`);
        failed++;
    }

    // Test: Verify uniqueness with multiple batches
    console.log('\nTesting uniqueness across multiple batches...');
    
    try {
        resetIdCounter();
        const allIds = new Set();
        let batchesPassed = 0;
        const batchCount = 5;
        const batchSize = 20;

        for (let batch = 0; batch < batchCount; batch++) {
            for (let i = 0; i < batchSize; i++) {
                const id = generateId();
                
                if (allIds.has(id)) {
                    throw new Error(`Duplicate ID found across batches: ${id}`);
                }
                allIds.add(id);
            }
            batchesPassed++;
        }

        console.log(`✓ Generated ${batchCount * batchSize} unique IDs across ${batchCount} batches`);
        passed++;
    } catch (error) {
        console.error(`✗ Error during batch uniqueness test`);
        console.error(`  ${error.message}`);
        failed++;
    }

    // Test: Verify counter increments for uniqueness
    console.log('\nTesting counter-based uniqueness...');
    
    try {
        resetIdCounter();
        const id1 = generateId();
        const counter1 = getIdCounter();
        
        const id2 = generateId();
        const counter2 = getIdCounter();
        
        if (counter2 > counter1 && id1 !== id2) {
            console.log(`✓ Counter increments and IDs differ (counter: ${counter1} → ${counter2})`);
            passed++;
        } else {
            console.error(`✗ Counter did not increment properly or IDs are identical`);
            failed++;
        }
    } catch (error) {
        console.error(`✗ Error during counter test`);
        console.error(`  ${error.message}`);
        failed++;
    }

    console.log(`\nProperty 2 Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Property 3: ID Length Constraint
// **Feature: url-shrinker, Property 3: ID Length Constraint**
// **Validates: Requirements 2.3**
//
// For any generated Short ID, the length SHALL be between 4 and 8 characters inclusive.

function runIdLengthConstraintPropertyTest() {
    console.log('Running Property 3: ID Length Constraint\n');

    let passed = 0;
    let failed = 0;
    const iterations = 100;

    // Test: Verify all generated IDs are 4-8 characters
    console.log(`Testing ID length constraint across ${iterations} generations...`);
    
    try {
        resetIdCounter();
        let allWithinRange = true;
        let outOfRangeId = null;
        let outOfRangeLength = null;

        for (let i = 0; i < iterations; i++) {
            const id = generateId();
            
            if (id.length < 4 || id.length > 8) {
                allWithinRange = false;
                outOfRangeId = id;
                outOfRangeLength = id.length;
                break;
            }
        }

        if (allWithinRange) {
            console.log(`✓ All ${iterations} generated IDs have length between 4-8 characters`);
            passed++;
        } else {
            console.error(`✗ ID out of range: "${outOfRangeId}" (length: ${outOfRangeLength})`);
            failed++;
        }
    } catch (error) {
        console.error(`✗ Error during length constraint test`);
        console.error(`  ${error.message}`);
        failed++;
    }

    // Test: Verify minimum length is 4
    console.log('\nTesting minimum length constraint...');
    
    try {
        resetIdCounter();
        let minLengthValid = true;

        for (let i = 0; i < 50; i++) {
            const id = generateId();
            if (id.length < 4) {
                minLengthValid = false;
                break;
            }
        }

        if (minLengthValid) {
            console.log(`✓ All generated IDs have minimum length of 4 characters`);
            passed++;
        } else {
            console.error(`✗ Generated ID with length less than 4`);
            failed++;
        }
    } catch (error) {
        console.error(`✗ Error during minimum length test`);
        console.error(`  ${error.message}`);
        failed++;
    }

    // Test: Verify maximum length is 8
    console.log('\nTesting maximum length constraint...');
    
    try {
        resetIdCounter();
        let maxLengthValid = true;

        for (let i = 0; i < 50; i++) {
            const id = generateId();
            if (id.length > 8) {
                maxLengthValid = false;
                break;
            }
        }

        if (maxLengthValid) {
            console.log(`✓ All generated IDs have maximum length of 8 characters`);
            passed++;
        } else {
            console.error(`✗ Generated ID with length greater than 8`);
            failed++;
        }
    } catch (error) {
        console.error(`✗ Error during maximum length test`);
        console.error(`  ${error.message}`);
        failed++;
    }

    // Test: Verify length distribution
    console.log('\nTesting length distribution...');
    
    try {
        resetIdCounter();
        const lengthCounts = {};

        for (let i = 0; i < 100; i++) {
            const id = generateId();
            const len = id.length;
            lengthCounts[len] = (lengthCounts[len] || 0) + 1;
        }

        let allLengthsValid = true;
        for (const [length, count] of Object.entries(lengthCounts)) {
            const len = parseInt(length);
            if (len < 4 || len > 8) {
                allLengthsValid = false;
                break;
            }
        }

        if (allLengthsValid) {
            console.log(`✓ Length distribution is valid: ${JSON.stringify(lengthCounts)}`);
            passed++;
        } else {
            console.error(`✗ Invalid length found in distribution`);
            failed++;
        }
    } catch (error) {
        console.error(`✗ Error during length distribution test`);
        console.error(`  ${error.message}`);
        failed++;
    }

    console.log(`\nProperty 3 Test Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        runIdUniquenessPropertyTest,
        runIdLengthConstraintPropertyTest
    };
}
