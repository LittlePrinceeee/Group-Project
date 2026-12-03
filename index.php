<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="apple-touch-icon" sizes="180x180" href="favicon/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="favicon/favicon-16x16.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="stylesheet" href="styles/base.css">
    <script src="script.js" defer></script>
    <title>Vinlanda</title>
</head>
<body>
    <header>
        <nav>
            <img src="images/menu.svg" class="hamburger" alt="Menu">
            <img src="favicon/android-chrome-192x192.png" alt="Logo" >
            <p>Vinlanda</p> 
            
            <ul>
                <li><a href="index.php">Sales</a></li>
                <li><a href="pages/product.php">Product</a></li>
                <li><a href="pages/inventory.php">Inventory</a></li>
                <li><a href="pages/documentation.html">How to Use Our Site</a></li>
            </ul>
            <!-- Cart Area -->
            <div class="cartArea">
                <p class="userCart">Your Cart: 0</p>
                <button class="reset">Reset</button>
            </div>
        </nav>
    </header>
    <main>

    <!-- Sale Box -->
        <div id="sale-box">
            <img src="images/discount3.jpg" alt="Sale Image"> 
        
            <div class="sale-text">
                <p>Flash Sale - Today Only</p>
                <h2>Saving Your Money Everyday</h2>
                <p>Computer materials at discounted prices. After 15th December, price go back</p>
        
            </div>

            
        </div>
      

        <h1>Today's Discount</h1>

        <?php include 'pages/add.php';
                renderDiscountProductDisplays($pdo);
        ?>

        <div class = "discount-box">
            
            <div class="discount">
                <img src="images/sale1.jpg" alt="SO-DIMM RAM">
                <div>
                    <p>SO-DIMM RAM</p>
                    <p class="id">ID: RAM-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$79 <span>$149</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/keyboard.jpg" alt="Mechanical Keyboard">
                <div>
                    <p>Mechanical Keyboard</p>
                    <p class="id">ID: KB-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$59 <span>$119</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/logitechmouse.jpg" alt="Logitech Mouse">
                <div>
                    <p>Logitech Mouse</p>
                    <p class="id">ID: MOUSE-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$49 <span>$99</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/cpu.jpg" alt="Intel Core i7 CPU">
                <div>
                    <p>Intel Core i7 CPU</p>
                    <p class="id">ID: CPU-001</p>
                    <p class="quantity">Quantity: 35</p>
                    <p class="price">$35 <span>$99</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/gtx1080.jpg" alt="GeForce GTX 1080 GPU">
                <div>
                    <p>GeForce GTX 1080 GPU</p>
                    <p class="id">ID: GPU-001</p>
                    <p class="quantity">Quantity: 67</p>
                    <p class="price">$299 <span>$499</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/ssd.jpg" alt="SSD Memory">
                <div>
                    <p>SSD Memory</p>
                    <p class="id">ID: SSD-001</p>
                    <p class="quantity">Quantity: 72</p>
                    <p class="price">$129 <span>$199</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

           

            
        </div>
    </main>

    <footer>
        <h2>Vinlanda</h2>
        <p>Strong Computer. Strong Discount</p>
        <p>&copy; 2026 Vinlanda. All rights reserved.</p>
    </footer>
</body>
</html>

