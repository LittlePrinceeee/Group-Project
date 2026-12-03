<?php

$defaultImagePath = 'https://unsplash.com/photos/sodimm-ram-stick-nuc3NFB_6po';
$defaultAltText = 'RAM product image';
$defaultSource = 'https://unsplash.com/photos/sodimm-ram-stick-nuc3NFB_6po';

$pdo = connect_database();
createTables($pdo);
formValidation($pdo);

/* Connects to the DB */
function connect_database(){
    try{

        $pdo = new PDO('sqlite:'.__DIR__.'/../database/inventory.db');
		$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        return $pdo;

    }catch(PDOException $e){
        die($e->getMessage());
    }
}

/* creates empty tables, Product and Discount tables */
function createTables($pdo){
    $sql1 = "CREATE TABLE IF NOT EXISTS product(
        productid TEXT PRIMARY KEY,
        productname TEXT NOT NULL,
        price NUMERIC,
        quantity INT,
        productimage TEXT,
        alt TEXT,
        source TEXT
    )";

    $sql2 = "CREATE TABLE IF NOT EXISTS discount(
        productid TEXT,
        dpercentage INT,
        PRIMARY KEY (productid, dpercentage)
    )";

    
    $pdo->exec($sql1);
    
    $pdo->exec($sql2);

}

/*
Creates a product entry within the DB
$pdo : the PDO object
i: product ID 
n: product name
p: price
q: quantity
path: image path
a: alternate img text
s: image source*/
function createProduct($pdo, $i, $n, $p, $q, $path, $a, $s){

    $sqlInsert = 'INSERT INTO product VALUES (:productId, :productName, :productPrice, :productQuantity, :productPath, :productAlt, :productSource)';

    $statement = $pdo->prepare($sqlInsert);

    $statement->bindValue(':productId', $i);
    $statement->bindValue(':productName', $n);
    $statement->bindValue(':productPrice', $p);
    $statement->bindValue(':productQuantity', $q);
    $statement->bindValue(':productPath', $path);
    $statement->bindValue(':productAlt', $a);
    $statement->bindValue(':productSource', $s);

    $statement->execute();
}
/*$pdo: the PDO object that creates the db connection */
/*$i : the product id 
$per : the percentage discount. 100-0*/
function createDiscount($pdo, $i, $per){

    $sqlDiscount = 'INSERT INTO discount VALUES (:productId, :dpercentage)';

    $statement = $pdo->prepare($sqlDiscount);

    $statement->bindValue(':productId', $i);
    $statement->bindValue(':dpercentage', $per);

    $statement->execute();
}
/*$pdo: the PDO object that creates the db connection */
function renderInstockProductDisplays($pdo){
    $inStockQuery = $pdo->query('SELECT * FROM product WHERE quantity > 0;');

    echo '<div class="product-box">';


    while($entry = $inStockQuery->fetch()){
        
        /* Make product display */

        echo '<div class="product" > 
        <img src="'.$entry['productimage'].'" alt="'.$entry['alt'].'"> 
        <div> <p>'.$entry['productname'].'</p> 
        <p class="quantityDisplay">'.'Quantity: '.$entry['quantity'].'</p>
        <p class="productIdentifier"> '. 'ID: '.$entry['productid'].'</p>
        <p class="price">$'.$entry['price'].'</p>
        <button class="cart">Add to cart</button> </div> </div>';

    }

    echo '</div>';

    /*

    <div class="discount">
                <img src="images/sale1.jpg">
                <div>
                    <p>SO-DIMM RAM</p>
                    <p class="price">$79 <span>$149</span></p>
                    <button>Add to cart</button>
                </div>
            </div>

    */
}
/*original: original price */
/*off: percentage off between 0 and 100*/
function getDiscountPrice($original, $off){
    $math = $original - ($off/100) * $original;
    return round($math, 2);
}

/* Displays the discounted products 
Uses Echo */
/*$pdo: the PDO object that creates the db connection */
function renderDiscountProductDisplays($pdo){

    $discountQuery = $pdo->query("SELECT * FROM product, discount WHERE product.productid = discount.productid ORDER BY discount.dpercentage ASC");
/*$discountQuery = $pdo->query("SELECT product.productid, product.productname, product.price, product.quantity, product.productimage, product.alt, product.source, discount.dpercentage FROM product, discount WHERE product.productid = discount.productid ORDER BY discount.dpercentage ASC");
*/
    echo '<div class="discount-box">';

    while($entry = $discountQuery->fetch()){
        /*echo display */

        $newPrice = getDiscountPrice($entry['price'], $entry['dpercentage']);
        echo '<div class="discount" > 
            <img src="'.$entry['productimage'].'" alt="'.$entry['alt'].'"> 
            <div> <p>'.$entry['productname'].'</p> 
            <p class="quantityDisplay">'.$entry['quantity'].'</p>
            <p class="productIdentifier"> '.$entry['productid'].'</p>
            <p class="price">$'.$newPrice.' <span>'.$entry['price'].'</span></p>
            <button class="userCart">Add to cart</button> </div> </div>';   
    }
    echo '</div>';

}


function createNewItemDisplay(){

}

/*$pdo: the PDO object that creates the db connection */
/*pID is the product ID */
/*newQuantity is the new value for the quantity */
function updateQuantity($pdo, $pID, $newQuantity){

    $sqlUpdate = 'UPDATE product SET quantity = :newq
    WHERE productid= :matchedID';

    $updateStatement = $pdo->prepare($sqlUpdate);

    $updateStatement->bindValue(':matchedID', $pID);
    $updateStatement->bindValue(':newq', $newQuantity);

    $updateStatement->execute();

}

/* Updates price of a product based on the productID */
/*$pdo: the PDO object that creates the db connection */
/*pID: the product id */
/*userPrice: is the new price that will replace the old price */
function updatePrice($pdo, $pID, $userPrice){

    $sqlUpdate = 'UPDATE product SET price = :newPrice
    WHERE productid= :matchedID';

    $updateStatement = $pdo->prepare($sqlUpdate);

    $updateStatement->bindValue(':matchedID', $pID);
    $updateStatement->bindValue(':newPrice', $userPrice);

    $updateStatement->execute();

}


/*$pdo: the PDO object that creates the db connection */
function formValidation($pdo){
    global $defaultImagePath;
    global $defaultAltText;
    global $defaultSource;

    if ($_SERVER["REQUEST_METHOD"] == "POST"){

     /* check that form is filled with required info to create product*/
        if( isset($_POST["name"]) && isset($_POST["id"]) && isset($_POST["quantity"]) && isset($_POST["price"])){
            
        try{
            //if a image is given
            if(!empty(trim($_POST["path"])) && isset($_POST["alt"]) && isset($_POST["source"])){
                // put image in item entry

                echo "<p> New product will be created with image</p>"; /*test*/

                createProduct($pdo, $_POST["id"], $_POST["name"], $_POST["price"], $_POST["quantity"], $_POST["path"], $_POST["alt"], $_POST["source"]);
                
                echo "<p> New product HAS been created with image</p>"; /*test*/

            }else{ //do null for images, or do a default image
                createProduct($pdo, $_POST["id"], $_POST["name"], $_POST["price"], $_POST["quantity"], $defaultImagePath, $defaultAltText,$defaultSource);
                echo "<p> New product HAS been created withOUT image</p>"; /*test*/
            }


            //check if discount field is filled in
            if(isset($_POST["discountId"]) && isset($_POST["percentage"])){
                try{
                $newUserID = $_POST["discountId"];
                $discountMatch = 'SELECT discount.productid FROM product, discount WHERE product.productid = discount.productid ORDER BY discount.dpercentage ASC';
                createDiscount($pdo, $_POST["discountId"], $_POST["percentage"]);
                }catch(PDOException $e){
                    echo "<p>ERROR failed to create discount entry in DB </p>"; /*test*/
        
                }
        //otherwise inval
            }

        }catch(PDOException $e){
            echo "<p>ERROR failed to create product entry in DB </p>"; /*test*/
        }
        //check if ONLY discount info is filled in
        }else if(isset($_POST["discountId"]) && isset($_POST["percentage"])){
        //check if discountId already exists in database
            try{
            $newUserID = $_POST["discountId"];
            $discountMatch = 'SELECT discount.productid FROM product, discount WHERE product.productid = discount.productid ORDER BY discount.dpercentage ASC';
        
            //if valid
            createDiscount($pdo, $_POST["discountId"], $_POST["percentage"]);
            }catch(PDOException $e){
                echo "<p>ERROR failed to create discount entry in DB </p>"; /*test*/
    
            }
        //otherwise invalid, give warning that no product matching the discountId exists within the DB
        }
    }
}

/*
$_POST["name"] //product name 

$_POST["quantity"]
input names: name, id, quantity, price, path, alt, source, discountId, percentage
*/

/* sell computer parts? */

/* create some initial products */

/*createProduct($pdo,'1118', "USBC Cabling", "12.99",'20', "/images/sale1.jpg", "SO-DIMM RAM board", "https://unsplash.com/photos/sodimm-ram-stick-nuc3NFB_6po");
*/
?>