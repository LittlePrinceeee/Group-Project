<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vinlanda</title>
    <link rel="stylesheet" href="../styles/base.css">
    <link rel="stylesheet" href="../styles/inventory.css">  
    <script src="../script.js" defer></script>
    <script src="../inventory.js" defer></script>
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
        </nav>
    </header>

    <main>
        <h1>Inventory</h1>
        <!-- add PHP action -->
        <form method="post" action="add.php" nonvalidate>
            <fieldset>
                <legend>Add an Product</legend>
                <label>Product Name  <span class="required">required</span> <span class="error-message">* empty</span>
                    <input type="text" id="uname" name="name" required>
                    <div class="error-message" id="nameError"></div>
                </label>

                <label>ID <span class="required">required</span> <span class="error-message">* must be a unique set of 4-8 digits. Can include letters and numbers. No special characters. No spaces.</span>
                    <input type="text" id="uid" name="id" required>
                    <div class="error-message" id="idError"></div>
                </label>

                <label>Quantity <span class="required">required</span> <span class="error-message">* Quantity must be a number greater than 0</span>
                    <input type="number" id="uquantity" min="1" step="1" name="quantity" required>
                    <div class="error-message" id="quantityError"></div>
                </label>

                <label>Price per unit <span class="required">required</span> <span class="error-message">* price must be greater than 0</span>
                    <input type="number" id="uprice" min="0.01" name="price" step="0.01" required>
                    <div class="error-message" id="priceError"></div>
                </label>

                <fieldset>
                    <legend>Product Image</legend>
                
                    <label>Image Path <span class="short-description">| The path for the img file ex:'images/photo.jpg' (optional)</span>
                    <input type="text" id="upath" name="path">
                    </label>
                    <label>
                        Image description <span class="short-description">| A short description of the image. Will display as alternative text if the image does not load. (optional)</span>
                        <input type="text" id="ualt" name="alt">
                    </label>
                    <label>Image source <span class="short-description">| A link or citation for where the image came from, or who created it. (optional)</span>
                        <input type="text" id="usource" name="source">
                    </label>
                </fieldset>
            </fieldset>

            <fieldset>
                <legend>Add Discount</legend>

                <label>
                    Product ID <span class="error-message">* empty</span>
                    <input type="text" name="discountId">
                </label>

                <label>
                    Percentage Discounted <span class="short-description">| A number between 100 and 0</span><span class="error-message">* wrong number given</span>
                    <input type="number" max="100" min="1" step="1" name="percentage">
                </label>

            </fieldset>

            <button type="submit" id="submitForm">Add</button>
            <button type="reset" id="clearForm">Clear</button>
            
        </form>
    </main>

    <footer>
        <p>Vinlanda</p>
        <p>Strong Computer. Strong Discount</p>
        <p>&copy; 2026 Vinlanda. All rights reserved.</p>
    </footer>
</body>
</html>