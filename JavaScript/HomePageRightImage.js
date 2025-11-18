function setFeaturedImage() {
    // Select the header, footer, and the featured image element (right-side image) from the DOM
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    const featuredImage = document.querySelector('.featured-image-right');

    // Check if the required elements (header, footer, or featured image) are present in the DOM
    if (!header || !footer || !featuredImage) {
        console.error("Required elements (header, footer, or .featured-image) are missing.");
        return; // Exit the function if any element is missing
    }

    // Calculate the bottom position of the header (header height + offset from the top of the page)
    const headerBottom = header.offsetHeight + header.offsetTop;

    // Get the top position of the footer relative to the page
    const footerTop = footer.offsetTop;

    // Calculate the height available for the featured image by subtracting the header's bottom from the footer's top
    const imageHeight = footerTop - headerBottom;

    // Dynamically apply styles to position and size the featured image on the right side
    featuredImage.style.position = "absolute"; // Position the element absolutely within the page
    featuredImage.style.right = "0"; // Align the image to the right side of the viewport
    featuredImage.style.top = `${headerBottom}px`; // Position the top of the image below the header
    featuredImage.style.width = "20%"; // Set the width to 20% of the viewport width
    featuredImage.style.height = `${imageHeight}px`; // Set the height dynamically based on available space
    featuredImage.style.backgroundImage = "url('images/Old Kratos.jpg')"; // Set the background image for the element
    featuredImage.style.backgroundSize = "cover"; // Make the image cover the entire div
    featuredImage.style.backgroundRepeat = "no-repeat"; // Prevent the image from repeating
    featuredImage.style.backgroundPosition = "center"; // Center the image within the div
    featuredImage.style.zIndex = "-1"; // Place the image behind other content
}

// Run the function after the page has fully loaded to ensure elements are available
window.addEventListener('load', setFeaturedImage);

// Re-run the function when the window is resized to adjust the featured image's position and size
window.addEventListener('resize', setFeaturedImage);

