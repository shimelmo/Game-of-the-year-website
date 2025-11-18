document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".spotlight-btn"); // Select all "Watch Trailer" buttons
    const closeIcons = document.querySelectorAll(".close-icon"); // Select all close icons
    const trailerContainers = document.querySelectorAll(".trailer-container"); // Select all trailer containers

    // Loop through each button to add a click event listener
    buttons.forEach((button, index) => {
        button.addEventListener("click", () => {
            trailerContainers[index].classList.remove("active"); // Show the corresponding trailer
        });
    });

    // Loop through each close icon to add a click event listener
    closeIcons.forEach((icon, index) => {
        icon.addEventListener("click", () => {
            trailerContainers[index].classList.add("active"); // Hide the corresponding trailer
            const video = trailerContainers[index].querySelector("video");
            video.pause(); // Pause the video
            video.currentTime = 0; // Reset the video to the beginning
        });
    });
});