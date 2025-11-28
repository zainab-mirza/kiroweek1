/**
 * URL Shrinker Application
 * Main entry point that initializes and orchestrates all modules
 */

/**
 * Initializes the entire application
 */
function initializeApp() {
    try {
        // Initialize storage first
        initializeStorage();

        // Check for redirect on page load
        handleRedirect();

        // Initialize UI after checking for redirect
        // (if redirect happens, UI won't be needed)
        initializeUI();

        console.log('URL Shrinker initialized successfully');
    } catch (error) {
        console.error('Error initializing application:', error);
        displayError('Failed to initialize application. Please refresh the page.');
    }
}

/**
 * Runs when DOM is fully loaded
 */
document.addEventListener('DOMContentLoaded', initializeApp);

/**
 * Handles any unhandled errors
 */
window.addEventListener('error', (event) => {
    console.error('Unhandled error:', event.error);
});

/**
 * Handles unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});
