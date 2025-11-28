# Design Document: Simple URL Shrinker

## Overview

The Simple URL Shrinker is a client-side web application that generates shortened URLs and manages redirects entirely within the browser. The system uses localStorage for persistence, eliminating the need for backend infrastructure. The application follows a single-page architecture with hash-based routing for redirect handling.

### Key Design Principles

- **No Backend**: All operations occur in the browser
- **Privacy-First**: No tracking, analytics, or external communication
- **Minimal Dependencies**: Pure HTML, CSS, and JavaScript
- **Offline-Capable**: Works without internet after initial load
- **Mobile-Friendly**: Responsive design for all screen sizes

## Architecture

### System Components

```
┌─────────────────────────────────────────────────────┐
│           URL Shrinker Application                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │         User Interface Layer                 │  │
│  │  - Input field for long URLs                 │  │
│  │  - Shorten button                            │  │
│  │  - Results display area                      │  │
│  │  - Copy-to-clipboard button                  │  │
│  └──────────────────────────────────────────────┘  │
│                      ↓                              │
│  ┌──────────────────────────────────────────────┐  │
│  │      Application Logic Layer                 │  │
│  │  - URL validation                            │  │
│  │  - ID generation                             │  │
│  │  - Redirect handling                         │  │
│  │  - State management                          │  │
│  └──────────────────────────────────────────────┘  │
│                      ↓                              │
│  ┌──────────────────────────────────────────────┐  │
│  │      Storage Layer                           │  │
│  │  - localStorage persistence                  │  │
│  │  - Data serialization/deserialization        │  │
│  │  - Mapping management                        │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Data Flow Diagram

```
User Input (Long URL)
        ↓
   Validate URL
        ↓
   Check if exists in storage
        ├─ YES → Return existing Short ID
        └─ NO → Generate new Short ID
        ↓
   Store mapping in localStorage
        ↓
   Display shortened URL
        ↓
   User copies link
        ↓
   User shares link
        ↓
   User/recipient accesses link with hash
        ↓
   Application detects hash fragment
        ↓
   Lookup Short ID in localStorage
        ├─ FOUND → Redirect to Long URL
        └─ NOT FOUND → Display error
```

## Components and Interfaces

### 1. URL Validation Module

**Responsibility**: Validate user input URLs

**Interface**:
```javascript
isValidUrl(urlString: string): boolean
```

**Behavior**:
- Accepts URLs with http:// or https:// protocol
- Rejects empty or whitespace-only strings
- Rejects malformed URLs
- Returns true for valid URLs, false otherwise

### 2. ID Generation Module

**Responsibility**: Generate unique Base62 Short IDs

**Interface**:
```javascript
generateId(): string
```

**Behavior**:
- Generates unique IDs using Base62 encoding (0-9, a-z, A-Z)
- IDs are 4-8 characters in length
- Uses an internal counter to ensure uniqueness
- Deterministic based on counter value

### 3. Storage Management Module

**Responsibility**: Manage localStorage operations

**Interface**:
```javascript
saveMapping(id: string, url: string): void
getMapping(id: string): string | null
getAllMappings(): Array<{id: string, url: string, timestamp: number}>
mappingExists(url: string): string | null
initializeStorage(): void
```

**Behavior**:
- Stores mappings as JSON in localStorage
- Includes timestamp metadata with each mapping
- Handles localStorage unavailability gracefully
- Validates data integrity on load

### 4. Redirect Handler Module

**Responsibility**: Handle automatic redirects on page load

**Interface**:
```javascript
handleRedirect(): void
```

**Behavior**:
- Detects hash fragment on page load
- Extracts Short ID from hash
- Looks up mapping in storage
- Redirects to Long URL or displays error

### 5. UI Controller Module

**Responsibility**: Manage user interface interactions

**Interface**:
```javascript
initializeUI(): void
handleShortenClick(): void
displayResult(id: string, url: string): void
displayError(message: string): void
copyToClipboard(text: string): void
```

**Behavior**:
- Binds event listeners to UI elements
- Updates DOM based on application state
- Provides visual feedback for user actions
- Handles clipboard operations

## Data Models

### Mapping Object

```javascript
{
  id: string,           // Short ID (4-8 chars, Base62)
  url: string,          // Original Long URL
  timestamp: number     // Creation time (milliseconds since epoch)
}
```

### Storage Schema

```javascript
// localStorage key: "urlShrinker_mappings"
{
  "mappings": [
    {
      "id": "abc1",
      "url": "https://example.com/very/long/url",
      "timestamp": 1699564800000
    },
    {
      "id": "def2",
      "url": "https://another-site.com/path",
      "timestamp": 1699564900000
    }
  ],
  "counter": 42
}
```

## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: URL Validation Consistency

*For any* input string, if the string is a valid URL with http:// or https:// protocol, then `isValidUrl()` SHALL return true. If the string is empty, contains only whitespace, or lacks a valid protocol, then `isValidUrl()` SHALL return false.

**Validates: Requirements 1.1, 1.2, 1.3**

### Property 2: ID Uniqueness

*For any* sequence of URL shortening operations, each generated Short ID SHALL be unique and not collide with any previously generated ID within the same session.

**Validates: Requirements 2.2, 2.4**

### Property 3: ID Length Constraint

*For any* generated Short ID, the length SHALL be between 4 and 8 characters inclusive.

**Validates: Requirements 2.3**

### Property 4: Mapping Storage Round Trip

*For any* valid URL that is shortened and stored, retrieving the mapping from localStorage using the generated Short ID SHALL return the exact same URL that was originally stored.

**Validates: Requirements 3.1, 3.3, 8.1, 8.3**

### Property 5: Duplicate URL Detection

*For any* URL that has already been shortened and stored, attempting to shorten the same URL again SHALL return the existing Short ID instead of generating a new one.

**Validates: Requirements 1.5, 3.1**

### Property 6: Redirect Accuracy

*For any* valid Short ID in storage, accessing the application with hash fragment `#/{id}` SHALL automatically redirect to the corresponding Long URL stored in localStorage.

**Validates: Requirements 4.1, 4.2, 4.4**

### Property 7: Invalid Redirect Handling

*For any* Short ID that does not exist in storage, accessing the application with hash fragment `#/{id}` SHALL display an error message and not perform a redirect.

**Validates: Requirements 4.3, 7.3**

### Property 8: Data Persistence

*For any* mapping stored in localStorage, closing and reopening the browser window SHALL preserve the mapping, and subsequent retrieval SHALL return the same data.

**Validates: Requirements 3.2, 3.4**

### Property 9: JSON Serialization Integrity

*For any* mapping object serialized to JSON and stored in localStorage, deserializing the JSON SHALL produce an object with identical id, url, and timestamp fields.

**Validates: Requirements 8.1, 8.2, 8.3**

### Property 10: Clipboard Copy Functionality

*For any* shortened URL displayed in the UI, clicking the copy button SHALL place the complete shortened URL (including domain and hash) into the user's clipboard.

**Validates: Requirements 5.4**

## Error Handling

### Error Scenarios

1. **Invalid URL Format**
   - User enters malformed URL
   - Response: Display "Please enter a valid URL (http:// or https://)"

2. **Empty Input**
   - User submits empty or whitespace-only input
   - Response: Display "URL cannot be empty"

3. **localStorage Unavailable**
   - Browser has disabled localStorage or quota exceeded
   - Response: Display "Storage unavailable. Please check browser settings."

4. **Invalid Short ID on Redirect**
   - User accesses link with non-existent Short ID
   - Response: Display "Link not found or has expired"

5. **Corrupted Storage Data**
   - localStorage contains invalid JSON or malformed data
   - Response: Reinitialize storage and display "Storage was reset due to corruption"

### Error Recovery

- All errors are caught and logged to browser console
- User-friendly messages are displayed in the UI
- Application remains functional after error recovery
- No data loss occurs during error handling

## Testing Strategy

### Unit Testing Approach

Unit tests verify specific examples and edge cases:

- **URL Validation Tests**: Test valid URLs, invalid formats, empty strings, whitespace
- **ID Generation Tests**: Verify uniqueness, length constraints, Base62 encoding
- **Storage Tests**: Test save/retrieve operations, JSON serialization, data integrity
- **Redirect Tests**: Test hash detection, lookup success/failure, redirect behavior
- **UI Tests**: Test DOM updates, event handling, clipboard operations

### Property-Based Testing Approach

Property-based tests verify universal properties across many randomly generated inputs:

- **Property 1 (URL Validation)**: Generate random strings and verify validation logic
- **Property 2 (ID Uniqueness)**: Generate many URLs and verify all IDs are unique
- **Property 3 (ID Length)**: Generate many IDs and verify length is 4-8 characters
- **Property 4 (Storage Round Trip)**: Generate URLs, store, retrieve, and verify equality
- **Property 5 (Duplicate Detection)**: Store same URL twice and verify same ID returned
- **Property 6 (Redirect Accuracy)**: Generate mappings, set hash, verify redirect target
- **Property 7 (Invalid Redirect)**: Test non-existent IDs and verify error handling
- **Property 8 (Data Persistence)**: Simulate session reload and verify data survives
- **Property 9 (JSON Integrity)**: Serialize/deserialize and verify data equality
- **Property 10 (Clipboard)**: Verify clipboard contains correct shortened URL

### Testing Framework

- **Unit Tests**: Native JavaScript with simple assertion library
- **Property-Based Tests**: fast-check library for JavaScript
- **Test Configuration**: Minimum 100 iterations per property test
- **Test Execution**: Tests run in browser console or Node.js environment

### Test Coverage Goals

- All core functions have unit tests
- All correctness properties have corresponding property-based tests
- Edge cases are covered by both unit and property tests
- Error handling is validated through unit tests

## Security Considerations

### Privacy Guarantees

- No external API calls or network requests
- No cookies or tracking mechanisms
- No analytics or telemetry collection
- All data stored locally in browser

### Data Safety

- URLs stored only in localStorage (user's device)
- No data transmission to servers
- User can clear data by clearing browser storage
- No automatic data expiration (user controls deletion)

### Input Validation

- All user input is validated before processing
- URLs must have valid protocol (http:// or https://)
- No code injection or XSS vulnerabilities
- DOM updates use safe methods (textContent, not innerHTML)

## UI/UX Design

### Layout

```
┌─────────────────────────────────────┐
│     URL Shrinker                    │
├─────────────────────────────────────┤
│                                     │
│  Enter your long URL:               │
│  ┌─────────────────────────────┐   │
│  │ https://example.com/...     │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐  │
│  │    Shorten URL               │  │
│  └──────────────────────────────┘  │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  Your shortened URL:                │
│  ┌─────────────────────────────┐   │
│  │ index.html#/abc123          │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐  │
│  │    Copy to Clipboard         │  │
│  └──────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

### Mobile Responsiveness

- Single column layout on mobile devices
- Touch-friendly button sizes (minimum 44x44px)
- Responsive font sizes using viewport units
- Full-width input and button elements
- Adequate spacing for touch interaction

### Visual Feedback

- Button hover states on desktop
- Button active states on click
- Success message after copying to clipboard
- Error messages displayed in red
- Loading state during processing (if needed)

### Accessibility

- Semantic HTML elements (form, input, button)
- ARIA labels for screen readers
- Keyboard navigation support
- Color contrast meets WCAG standards
- Focus indicators for keyboard users
