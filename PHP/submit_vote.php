<!DOCTYPE html>
<html lang="en">
<!-- Declares the document type as HTML5 and sets the language to English -->
<head>
    <meta charset="UTF-8">
    <!-- Sets the character encoding to UTF-8 for international character support -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Ensures the website is responsive on all devices -->
    <title>Vote Submitted | Game of the Year</title>
    <!-- Sets the title of the page -->
    <link rel="stylesheet" href="styles.css">
    <!-- Links the external CSS file for styling -->
</head>
<body>
    <header>
        <!-- Header section containing navigation -->
        <nav>
            <!-- Navigation bar -->
            <div class="logo">Game of the Year</div>
            <!-- Displays the website logo or name -->
            <ul class="nav-links">
                <!-- Unordered list for navigation links -->
                <li><a href="home.html">Home</a></li>
                <!-- Link to the Home page -->
                <li><a href="nominations.html">Nominations</a></li>
                <!-- Link to the Nominations page -->
                <li><a href="voting.html">Voting</a></li>
                <!-- Link to the Voting page -->
                <li><a href="hall_of_fame.html">Hall of Fame</a></li>
                <!-- Link to the Hall of Fame page -->
                <li><a href="events.html">Events</a></li>
                <!-- Link to the Events page -->
                <li><a href="contact.html">Contact</a></li>
                <!-- Link to the Contact page -->
            </ul>
        </nav>
    </header>

    <div class="featured-image-left"></div>
    <!-- Placeholder div for the left featured image -->
    <div class="featured-image-right"></div>
    <!-- Placeholder div for the right featured image -->

    <main>
        <!-- Main content area -->
        <section class="form-results">
            <!-- Section to display voting results -->
            <h1>You have voted for:</h1>
            <!-- Heading to introduce the user's choice -->
            <div class="voted-for">
                <!-- Container for the voted game details -->
                <h2><?php echo $gameName; ?></h2>
                <!-- Displays the name of the game voted for -->
                <img class="voted-image" src="<?php echo $gameImage; ?>" alt="<?php echo $gameName; ?>">
                <!-- Displays the image of the game with alt text for accessibility -->
            </div>
            <p>Thank you for casting your vote! Your input is highly valued.</p>
            <!-- Thank you message for the user -->
            <button class="spotlight-btn" onclick="location.href='voting.html'">Back to Voting</button>
            <!-- Button to redirect the user back to the Voting page -->
        </section>
    </main>

    <footer>
        <!-- Footer section -->
        <p>&copy; 2024 Game of the Year. All rights reserved.</p>
        <!-- Copyright notice -->
    </footer>

    <!-- JavaScript files -->
    <script src="JavaScript/MainPageHeight.js"></script>
    <!-- Script to dynamically set the main page height -->
    <script src="JavaScript/HomePageLeftImage.js"></script>
    <!-- Script for managing the left featured image -->
    <script src="JavaScript/HomePageRightImage.js"></script>
    <!-- Script for managing the right featured image -->
</body>
</html>


