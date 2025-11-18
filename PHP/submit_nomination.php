<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nomination Submitted | Game of the Year</title>
    <link rel="stylesheet" href="styles.css"> 
</head>
<body>
    <header>
        <nav>
            <div class="logo">Game of the Year</div>
            <ul class="nav-links">
                <li><a href="home.html">Home</a></li>
                <li><a href="nominations.html">Nominations</a></li>
                <li><a href="voting.html">Voting</a></li>
                <li><a href="hall_of_fame.html">Hall of Fame</a></li>
                <li><a href="events.html">Events</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </nav>
    </header>

    <div class="featured-image-left"></div>
    <div class="featured-image-right"></div> 

    <main>
    <!-- Main content area -->

    <section class="form-results">
        <!-- Section to display the results of the submitted nomination form -->
        <h1>Nomination Submitted</h1>
        <!-- Main heading thanking the user for their submission -->
        <p>Thank you for submitting your nomination! Here are the details you provided:</p>
        <!-- Description explaining the purpose of this page -->

        <ul>
            <!-- Unordered list to display the nomination details -->
            <?php
            // PHP script to retrieve and display submitted nomination details
            echo "<li><strong>Game Name:</strong> " . htmlspecialchars($_POST['game-name']) . "</li>";
            // Displays the game name while sanitizing the input to prevent XSS attacks
            echo "<li><strong>Release Year:</strong> " . htmlspecialchars($_POST['release-year']) . "</li>";
            // Displays the release year of the game
            echo "<li><strong>Category:</strong> " . htmlspecialchars($_POST['game-category']) . "</li>";
            // Displays the game category
            echo "<li><strong>Why This Game:</strong> " . htmlspecialchars($_POST['reason']) . "</li>";
            // Displays the user's reasoning for the nomination
            echo "<li><strong>Your Email:</strong> " . htmlspecialchars($_POST['email']) . "</li>";
            // Displays the user's email address
            echo "<li><strong>Phone Number:</strong> " . htmlspecialchars($_POST['phone-number']) . "</li>";
            // Displays the user's phone number
            ?>
        </ul>

        <p>Your nomination will be considered for Game of the Year, and if enough people vote for the same game, it could potentially win!</p>
        <!-- Encouraging message explaining the nomination process -->

        <button class="spotlight-btn" onclick="location.href='nominations.html'">Back to Nominations</button>
        <!-- Button to redirect the user back to the nominations page -->
    </section>
</main>


    <script src="JavaScript/MainPageHeight.js"></script>
    <script src="JavaScript/HomePageLeftImage.js"></script>
    <script src="JavaScript/HomePageRightImage.js"></script>

    <footer>
        <p>&copy; 2024 Game of the Year. All rights reserved.</p>
    </footer>

</body>
</html>
