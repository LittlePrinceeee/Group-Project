
let userName = document.getElementById("uname");
let userID = document.getElementById("uid");
let userQuantity = document.getElementById("uquantity");
let userPrice = document.getElementById("uprice");
let userDiscountId = document.querySelector('[name]="discountId"]');
let userDiscountPer = document.querySelector('[name]="percentage"]');
let form = document.querySelector('form');

document.addEventListener('DOMContentLoaded', function(){

    userName.addEventListener("focus", (event)=>{
        productNameValidation(event.target);
    });
    
    userID.addEventListener("focus", (event)=>{
        productIDValidator(event.target);
    });
    
    
    userQuantity.addEventListener("focus", (event) =>{
        productQuantityValidator(event.target);
    });

    userPrice.addEventListener("focus", (e)=> {productPriceValidator(e);});
    
    /* uses productIDValidator Function */
    userDiscountId.addEventListener("focus", (event) =>{
        productIDValidator(event.target);
    } );


    userDiscountPer.addEventListener("focus", (event) =>{
        discountValidator(event.target);
    });

    /*event listener for submit event */

    
    form.addEventListener("submit", formSubmitValidate);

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
function productNameValidation(node){
    let userChosenName = node.value;
    /*Not null, not empty string, not only spaces */
    let pattern = /[a-zA-Z0-9]+[a-zA-Z0-9 ]*/;
    
    if(!pattern.test(userChosenName)){
        toggleError(node); /*error display */
        return false;
    }else{ /*valid*/
        return true;
    }
   
};

function productIDValidator(node){
    let userChosenID = node.value;

    /* \w is a regular expression for matching a-zA-Z1-0, no spaces*/
    let pattern = /[a-zA-Z0-9]{4,8}/;
    if(pattern.test(userChosenID) && userChosenID.length >= 4 && userChosenID.length <= 8){
        /*correct name value, do nothing */
        return true;
    }else{
        toggleError(node);
        /*display error */
        return false;
    }
};

function productQuantityValidator(node){
    let userInput = node.value;
    if(isNaN(userInput) || ( (isNaN(userInput)== false) && userInput <= 0)){
        toggleError(node);
        return false;
    }else{ /* user quantity value is valid */
        return true;
    }
};

function productPriceValidator(node){
    let uprice = node.value;
    if(isNaN(uprice) || ( !isNaN(uprice) && uprice <= 0)){
        toggleError(node);
        return false;
    }else{
        return true;
    }
};

/* add this validation */
/*function productPathValidator(){

} */

function discountValidator(node){
    let upercentage = node.value;
    let notNumber = isNaN(upercentage);
    /*if notNumber true, user's input is NOT a number */
    /*if notNumber is false, user's input is a number */
    if(notNumber || (!notNumber && (upercentage <= 0 || upercentage >= 100) )){
        toggleError(node);
        return false;
    }else{
        return true;
    }
}

function formSubmitValidate(){
    e.preventDefault();
    /*validate required fields*/
    if(productNameValidation(userName) && productIDValidator(userID) && productQuantityValidator(userQuantity) && productPriceValidator(userPrice)){
        /* User info is correct, proceed to submit */
        /*write code for submit to server */
    }
    

    /* validate user Discount info */
    
    /* if empty, submit to server */
    /* if both filled, check validation */
    /* if one filled, don't submit, do error */
    productIDValidator(userDiscountId);
    discountValidator(userDiscountPer);
}

