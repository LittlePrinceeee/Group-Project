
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

/*let errorList = document.querySelectorAll('.error-message');*/

function toggleError(inputEl){
    /*let spanEl = inputEl.previousElementSibling;*/
    /*if(spanEl.nodeName === "SPAN"){
        spanEl.classList.toggle("hidden");
    }*/
    let error = inputEl.parentNode.querySelector('.error-message');
    //for(let error of errorList){
        if(error.parentNode === inputEl.parentNode){
            error.toggleAttribute("hidden");
        }
    //}
}



/* validation: if name empty, no submission allowed, show message */
function productNameValidation(event){
    let userChosenName = event.target.value;
    let pattern = /[a-zA-Z0-9]+[a-zA-Z0-9 ]*/;
    
    if(/*Not null, not empty string, not only spaces */){

    }else{
        /*display error message. 'Product name is empty. Must put a name */
        /*required */
        toggleError(event.target);
    }
};

function productIDValidator(event){
    let userChosenID = event.target.value;

    /* \w is a regular expression for matching a-zA-Z1-0, no spaces*/
    let pattern = /[a-zA-Z0-9]{4,8}/;
    if(pattern.test(userChosenID) && userChosenID.length >= 4 && userChosenID.length <= 8){
        /*correct name value, do nothing */
    }else{
        toggleError(event.target);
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
        toggleError(event.target);
    }
};

function productPriceValidator(event){
    let uprice = event.target.input;
    if(isNaN(uprice) || ( !isNaN(uprice) && uprice <= 0)){
        toggleError(event.target);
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
        toggleError(event.target);
    }
}