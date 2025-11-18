function MainPageHeight() {
    // Select the header, footer, and main elements from the DOM
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    const main = document.querySelector('main');

    // Check if the required elements (header, footer, or main) exist
    if (!header || !footer || !main) {
        console.error("Required elements (header, footer, or main) are missing.");
        return; // Exit the function if any element is missing
    }

    // Get the bottom position of the header (header height + its top offset)
    const headerBottom = header.offsetHeight + header.offsetTop;

    // Get the top position of the footer relative to the page
    const footerTop = footer.offsetTop;

    // Calculate the height available for the main element
    const mainHeight = footerTop - headerBottom;

    // Apply styles dynamically to adjust the main element's layout
    main.style.margin = "0 auto"; // Center the main content horizontally
    main.style.borderRadius = "0"; // Ensure the main element has no rounded corners
    main.style.height = `${mainHeight}px`; // Set the main element's height dynamically
    main.style.width = "60%"; // Set the main element's width to 60% of the viewport
    main.style.position = "centered"; // Position the main element in the center
}

// Run the function after the page loads to ensure elements are available
window.addEventListener('load', MainPageHeight);

// Re-run the function on window resize to adjust the main element dynamically
window.addEventListener('resize', MainPageHeight);

