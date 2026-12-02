
document.addEventListener('DOMContentLoaded', function(){

    let userName = document.getElementById("uname");
    userName.addEventListener("focus", productNameValidation);
    
    let userID = document.getElementById("uid");
    userID.addEventListener("focus", productIDValidator);
    let userQuantity = document.getElementById("uquantity");
    userQuantity.addEventListener("focus", productQuantityValidator);
    
    let userPrice = document.getElementById("uprice");
    let userPath = document.getElementById("upath");
    let userAlt = document.getElementById("uprice");

    let userSource = document.querySelector('[name="source"]');


});

/* validation: if name empty, no submission allowed, show message */
function productNameValidation(event){
    let userChosenName = event.target.value;
    if(/*Not null, not empty string, not only spaces */){

    }else{
        /*display error message. 'Product name is empty. Must put a name */
        /*required */
    }
}

function productIDValidator(event){
    let userChosenID = event.target.value;
    /*regular expression for matching a-zA-Z1-0, NO SPACES */
    if(/*regex*/ && userChosenID.length >= 4 && userChosenID.length <= 8){
        
    }else{
        /*display error */
        /*ID must be a unique set of 4-8 digits. 
        Can include letters and numbers. 
        No special characters. No spaces.  
        (required) */
    }
}

function productQuantityValidator(event){
    let userInput = event.target.input;
    if(isNaN(userInput) || ( (isNaN(userInput)== false) && userInput <= 0)){
        /*display error. Quantity must be a number greater than 0 */
    }
}