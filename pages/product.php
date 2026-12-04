<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vinlanda</title>
    <link rel="stylesheet" href="../styles/base.css">
    <script src="../script.js" defer></script>
</head>
<body>
    <header>
        <nav>
            <img src="../images/menu.svg" alt="menu" class="hamburger">
            <img src="../favicon/android-chrome-192x192.png" alt="Vinlanda Logo">
            <p>Vinlanda</p>
            <ul>
                <li><a href="../index.php">Sales</a></li>
                <li><a href="product.php">Product</a></li>
                <li><a href="inventory.php">Inventory</a></li>
                <li><a href="documentation.html">How to Use Our Site</a></li>
            </ul>

            <!-- Cart Area -->
            <div class="cartArea">
                <p class="userCart">Your Cart: 0</p>
                <button class="reset">Reset</button>
            </div>
        </nav>

        
    </header>
    <main>
        <?php include __DIR__ . '/add.php';
            renderInstockProductDisplays($pdo);
        ?>
    </main>
    <footer>
        <p>Vinlanda</p>
        <p>Strong Computer. Strong Discount</p>
        <p>&copy; 2026 Vinlanda. All rights reserved.</p>
    </footer>
</body>
</html>