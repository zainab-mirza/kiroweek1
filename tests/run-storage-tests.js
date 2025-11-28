/**
 * Storage Tests Runner
 * Runs storage unit and property-based tests
 */

const fs = require('fs');
const path = require('path');

// Load storage module
eval(fs.readFileSync(path.join(__dirname, '../src/storage.js'), 'utf8'));

// Load test modules
eval(fs.readFileSync(path.join(__dirname, './storage.test.js'), 'utf8'));
eval(fs.readFileSync(path.join(__dirname, './storage.property.test.js'), 'utf8'));

console.log('='.repeat(60));
console.log('URL Shrinker - Storage Tests');
console.log('='.repeat(60));
console.log();

// Run unit tests
console.log('UNIT TESTS');
console.log('-'.repeat(60));
const unitTestsPassed = runStorageTests();
console.log();

// Run property-based tests
console.log('PROPERTY-BASED TESTS');
console.log('-'.repeat(60));
const propertyTestsPassed = runAllStoragePropertyTests();
console.log();

// Summary
console.log('='.repeat(60));
if (unitTestsPassed && propertyTestsPassed) {
    console.log('✓ All Storage Tests PASSED');
    process.exit(0);
} else {
    console.log('✗ Some Storage Tests FAILED');
    process.exit(1);
}
