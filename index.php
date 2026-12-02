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
            <img src="images/menu.svg" class="hamburger">
            <img src="favicon/android-chrome-192x192.png">
            <p>Vinlanda</p> 
            
            <ul>
                <li><a href="index.php">Sales</a></li>
                <li><a href="pages/product.php">Product</a></li>
                <li><a href="pages/inventory.php">Inventory</a></li>
                <li><a href="pages/documentation.html">How to Use Our Site</a></li>
            </ul>

            <div class="cartArea">
                <p class="userCart">Your Cart: 0</p>
                <button class="reset">Reset</button>
            </div>
        </nav>
    </header>
    <main>
        <div id="sale-box">
            <img src="images/discount3.jpg"> 
            <!-- https://unsplash.com/photos/save-up-to-50-black-friday-clip-art-sUlR4Iul-9c -->
            <div class="sale-text">
                <p>Flash Sale - Today Only</p>
                <h2>Saving Your Money Everyday</h2>
                <p>Computer materials at discounted prices. After 15th December, price go back</p>
        
            </div>

            
        </div>
      

        <h2>Today's Discount</h2>

        <?php include 'pages/add.php';
                renderDiscountProductDisplays($pdo);
        ?>

        <div class = "discount-box">
            
            <div class="discount">
                <img src="images/sale1.jpg">
                <div>
                    <p>SO-DIMM RAM</p>
                    <p class="id">ID: RAM-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$79 <span>$149</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/keyboard.jpg">
                <div>
                    <p>Mechanical Keyboard</p>
                    <p class="id">ID: KB-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$79 <span>$149</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/logitechmouse.jpg">
                <div>
                    <p>Logitech Mouse</p>
                    <p class="id">ID: MOUSE-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$79 <span>$149</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/sale1.jpg">
                <div>
                    <p>SO-DIMM RAM</p>
                    <p class="id">ID: RAM-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$79 <span>$149</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/sale1.jpg">
                <div>
                    <p>SO-DIMM RAM</p>
                    <p class="id">ID: RAM-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$79 <span>$149</span></p>
                    <button class="cart">Add to cart</button>
                </div>
            </div>

            <div class="discount">
                <img src="images/sale1.jpg">
                <div>
                    <p>SO-DIMM RAM</p>
                    <p class="id">ID: RAM-001</p>
                    <p class="quantity">Quantity: 10</p>
                    <p class="price">$79 <span>$149</span></p>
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

<!-- 
https://unsplash.com/photos/sodimm-ram-stick-nuc3NFB_6po 
https://unsplash.com/photos/a-black-and-white-keyboard-with-red-keys-p5rgceFiOH0
https://unsplash.com/photos/black-logitech-corded-mouse-xo-MJALGPrI

https://lucide.dev/icons/menu
-->