
document.addEventListener('DOMContentLoaded', function(){

    let userName = document.getElementById("uname");
    userName.addEventListener("focus", productNameValidation);
    
    let userID = document.getElementById("uid");
    userID.addEventListener("focus", productIDValidator);
    
    let userQuantity = document.getElementById("uquantity");
    userQuantity.addEventListener("focus", productQuantityValidator);
    
    /*I don't think the img input stuff requires validators, cuz they are optional */
    /*let userPrice = document.getElementById("uprice");
    userPrice.addEventListener("focus", productPriceValidator);

    let userPath = document.getElementById("upath");
    userPath.addEventListener("focus", productPathValidator);

    let userAlt = document.getElementById("ualt");
    userAlt.addEventListener("focus", productAltValidator);
    let userSource = document.querySelector('[name="source"]');
    */

    let userDiscountId = document.querySelector('[name]="discountId"]');
    /* uses productIDValidator Function */
    userDiscountId.addEventListener("focus", productIDValidator);
    let userDiscountPer = document.querySelector('[name]="percentage"]');
    userDiscountPer.addEventListener("focus", discountValidator);

});

/* validation: if name empty, no submission allowed, show message */
function productNameValidation(event){
    let userChosenName = event.target.value;
    if(/*Not null, not empty string, not only spaces */){

    }else{
        /*display error message. 'Product name is empty. Must put a name */
        /*required */
    }
};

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
};

function productQuantityValidator(event){
    let userInput = event.target.input;
    if(isNaN(userInput) || ( (isNaN(userInput)== false) && userInput <= 0)){
        /*display error. Quantity must be a number greater than 0 */
        let spanEl = event.target.previousSibling;
        if(spanEl.nodeName === "SPAN"){
            spanEl.classList.toggle("hidden");
        }
    }
};

function productPriceValidator(event){
    let uprice = event.target.input;
    /*if not a number, OR is a number less than or equal to zero */
    if(isNaN(uprice) || ( !isNaN(uprice) && uprice <= 0)){
        /*error message, price must be a number greater than 0 */
    }
};

/* add this validation */
/*function productPathValidator(){

} */

function discountValidator(event){
    let upercentage = event.target.input;
    let notNumber = isNaN(upercentage);
    /*if notNumber true, user's input is NOT a number */
    /*if notNumber is false, user's input is a number */
    if(notNumber || (!notNumber && (upercentage <= 0 || upercentage >= 100) )){
        /*display error message. Percentage must be a number between 0 and 100. */
    }
}