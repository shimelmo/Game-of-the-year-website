function setFeaturedImage() {
    // Select the header, footer, and featured image elements from the DOM
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    const featuredImage = document.querySelector('.featured-image-left');

    // Check if any required elements are missing; if so, log an error and stop execution
    if (!header || !footer || !featuredImage) {
        console.error("Required elements (header, footer, or .featured-image) are missing.");
        return;
    }

    // Get the bottom position of the header (its height plus its top offset)
    const headerBottom = header.offsetHeight + header.offsetTop;

    // Get the top position of the footer
    const footerTop = footer.offsetTop;

    // Calculate the height available for the featured image based on the space between the header and footer
    const imageHeight = footerTop - headerBottom;

    // Apply dynamic styles to position and size the .featured-image element
    featuredImage.style.position = "absolute"; // Set the position to absolute
    featuredImage.style.left = "0"; // Align the image to the left side of the viewport
    featuredImage.style.top = `${headerBottom}px`; // Position the top of the image below the header
    featuredImage.style.width = "20%"; // Set the width of the image to 20% of the viewport width
    featuredImage.style.height = `${imageHeight}px`; // Set the height dynamically based on the calculated value
    featuredImage.style.backgroundImage = "url('images/Young Kratos.jpg')"; // Set the background image
    featuredImage.style.backgroundSize = "cover"; // Ensure the image covers the entire div
    featuredImage.style.backgroundRepeat = "no-repeat"; // Prevent the background from repeating
    featuredImage.style.backgroundPosition = "center"; // Center the image within the div
    featuredImage.style.zIndex = "-1"; // Set the image behind other content
}

// Run the function once the page has fully loaded
window.addEventListener('load', setFeaturedImage);

// Re-run the function when the window is resized to adjust the featured image's size and position
window.addEventListener('resize', setFeaturedImage);

