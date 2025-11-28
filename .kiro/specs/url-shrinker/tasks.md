# Implementation Plan: Simple URL Shrinker

## Overview

This implementation plan breaks down the URL Shrinker feature into discrete, manageable coding tasks. Each task builds incrementally on previous tasks, starting with core functionality and progressing through UI integration and testing.

---

## Tasks

- [x] 1. Set up project structure and initialize storage





  - Create directory structure: `src/`, `tests/`, `.kiro/specs/url-shrinker/`
  - Create `src/index.html` with semantic HTML structure
  - Create `src/style.css` with responsive styling
  - Create `src/app.js` as main application file
  - Create `tests/` directory for test files
  - _Requirements: 3.1, 3.3, 6.1_

- [x] 2. Implement URL validation module



  - Create `src/validators.js` with `isValidUrl()` function
  - Validate URLs with http:// or https:// protocol
  - Reject empty, whitespace-only, and malformed URLs
  - _Requirements: 1.1, 1.2, 1.3_

- [x]* 2.1 Write property test for URL validation



  - **Feature: url-shrinker, Property 1: URL Validation Consistency**
  - **Validates: Requirements 1.1, 1.2, 1.3**

- [x] 3. Implement ID generation module





  - Create `src/idGenerator.js` with `generateId()` function
  - Implement Base62 encoding (0-9, a-z, A-Z)
  - Generate IDs between 4-8 characters in length
  - Use internal counter for uniqueness
  - _Requirements: 2.1, 2.2, 2.3, 2.4_


- [ ]* 3.1 Write property test for ID uniqueness
  - **Feature: url-shrinker, Property 2: ID Uniqueness**
  - **Validates: Requirements 2.2, 2.4**


- [ ]* 3.2 Write property test for ID length constraint
  - **Feature: url-shrinker, Property 3: ID Length Constraint**
  - **Validates: Requirements 2.3**

- [x] 4. Implement storage management module




  - Create `src/storage.js` with storage functions
  - Implement `saveMapping(id, url)` to store in localStorage
  - Implement `getMapping(id)` to retrieve from localStorage
  - Implement `getAllMappings()` to list all stored mappings
  - Implement `mappingExists(url)` to check for duplicates
  - Implement `initializeStorage()` to load data on startup
  - Include timestamp metadata with each mapping
  - Handle localStorage unavailability gracefully
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x]* 4.1 Write property test for storage round trip

  - **Feature: url-shrinker, Property 4: Mapping Storage Round Trip**
  - **Validates: Requirements 3.1, 3.3, 8.1, 8.3**

- [x]* 4.2 Write property test for duplicate URL detection

  - **Feature: url-shrinker, Property 5: Duplicate URL Detection**
  - **Validates: Requirements 1.5, 3.1**

- [x]* 4.3 Write property test for data persistence

  - **Feature: url-shrinker, Property 8: Data Persistence**
  - **Validates: Requirements 3.2, 3.4**

- [x]* 4.4 Write property test for JSON serialization integrity


  - **Feature: url-shrinker, Property 9: JSON Serialization Integrity**
  - **Validates: Requirements 8.1, 8.2, 8.3**

- [ ] 5. Implement redirect handler module
  - Create `src/redirectHandler.js` with `handleRedirect()` function
  - Detect hash fragment on page load
  - Extract Short ID from hash (format: `#/abc123`)
  - Look up mapping in storage
  - Redirect to Long URL using `window.location.href`
  - Display error message if ID not found
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ]* 5.1 Write property test for redirect accuracy
  - **Feature: url-shrinker, Property 6: Redirect Accuracy**
  - **Validates: Requirements 4.1, 4.2, 4.4**

- [ ]* 5.2 Write property test for invalid redirect handling
  - **Feature: url-shrinker, Property 7: Invalid Redirect Handling**
  - **Validates: Requirements 4.3, 7.3**

- [ ] 6. Implement UI controller module
  - Create `src/uiController.js` with UI management functions
  - Implement `initializeUI()` to set up event listeners
  - Implement `handleShortenClick()` to process user input
  - Implement `displayResult(id, url)` to show shortened URL
  - Implement `displayError(message)` to show error messages
  - Implement `copyToClipboard(text)` for clipboard operations
  - Bind events to HTML elements (input, button, copy button)
  - Update DOM safely using textContent
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ]* 6.1 Write property test for clipboard copy functionality
  - **Feature: url-shrinker, Property 10: Clipboard Copy Functionality**
  - **Validates: Requirements 5.4**

- [ ] 7. Integrate all modules into main application
  - Update `src/app.js` to import all modules
  - Call `initializeStorage()` on startup
  - Call `handleRedirect()` on page load
  - Call `initializeUI()` to set up event listeners
  - Wire together validation, ID generation, storage, and UI
  - Ensure error handling is in place for all operations
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.1_

- [ ] 8. Implement error handling and edge cases
  - Handle invalid URL input with user-friendly messages
  - Handle localStorage unavailability
  - Handle corrupted storage data with reinitialization
  - Handle non-existent Short IDs on redirect
  - Handle empty input submission
  - Log errors to browser console for debugging
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 8.4_

- [ ] 9. Checkpoint - Ensure all tests pass
  - Run all unit tests and verify they pass
  - Run all property-based tests with minimum 100 iterations
  - Verify no console errors or warnings
  - Ask the user if questions arise

- [ ]* 10. Write unit tests for URL validation
  - Test valid URLs with http:// and https://
  - Test invalid URLs (missing protocol, malformed)
  - Test empty and whitespace-only inputs
  - Test edge cases (very long URLs, special characters)
  - _Requirements: 1.1, 1.2, 1.3_

- [ ]* 11. Write unit tests for ID generation
  - Test ID uniqueness across multiple generations
  - Test ID length is between 4-8 characters
  - Test Base62 encoding produces valid characters
  - Test deterministic behavior with counter
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ]* 12. Write unit tests for storage operations
  - Test saving and retrieving mappings
  - Test duplicate URL detection
  - Test getAllMappings() returns all stored data
  - Test storage initialization and data loading
  - Test error handling for localStorage unavailability
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ]* 13. Write unit tests for redirect handler
  - Test hash detection and parsing
  - Test redirect to valid Short ID
  - Test error display for invalid Short ID
  - Test automatic redirect on page load
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ]* 14. Write unit tests for UI controller
  - Test event listener binding
  - Test DOM updates for results display
  - Test error message display
  - Test clipboard copy functionality
  - Test input field clearing after submission
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ]* 15. Write integration tests
  - Test complete flow: input → validate → generate → store → display
  - Test complete redirect flow: hash → lookup → redirect
  - Test duplicate URL handling end-to-end
  - Test error scenarios across all modules
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.1_

- [ ] 16. Final checkpoint - Ensure all tests pass
  - Run all unit tests and verify they pass
  - Run all property-based tests with minimum 100 iterations
  - Verify no console errors or warnings
  - Ask the user if questions arise

---

## Implementation Notes

### Module Dependencies

- `app.js` imports all modules
- `uiController.js` imports `validators.js`, `idGenerator.js`, `storage.js`
- `redirectHandler.js` imports `storage.js`
- No circular dependencies

### Testing Framework

- **Unit Tests**: Native JavaScript with simple assertions
- **Property-Based Tests**: fast-check library
- **Test Files**: `tests/validators.test.js`, `tests/idGenerator.test.js`, `tests/storage.test.js`, `tests/redirectHandler.test.js`, `tests/uiController.test.js`

### Browser Compatibility

- Target modern browsers (Chrome, Firefox, Safari, Edge)
- Use ES6+ JavaScript features
- Rely on localStorage API (available in all modern browsers)
- Use Clipboard API for copy functionality

### Performance Considerations

- ID generation is O(1) operation
- Storage lookup is O(1) using object keys
- No network requests or async operations
- Redirect happens immediately on page load
