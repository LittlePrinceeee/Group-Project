
let userName = document.getElementById("uname");
let userID = document.getElementById("uid");
let userQuantity = document.getElementById("uquantity");
let userPrice = document.getElementById("uprice");
let userDiscountId = document.querySelector('[name="discountId"]');
let userDiscountPer = document.querySelector('[name="percentage"]');
let form = document.querySelector('form');


let allErrorMessages = document.querySelectorAll('.error-message');
/*make all error messages initially hidden */
for(const message of allErrorMessages){
    /*make error messages hidden */
    message.classList.add("hidden");
}

document.addEventListener('DOMContentLoaded', function(){

    userName.addEventListener("blur", (event)=>{
        productNameValidation(event.target);
    });
    
    userID.addEventListener("blur", (event)=>{
        productIDValidator(event.target);
    });
    
    
    userQuantity.addEventListener("blur", (event) =>{
        productQuantityValidator(event.target);
    });

    userPrice.addEventListener("blur", (e)=> {productPriceValidator(e.target);});
    
    /* uses productIDValidator Function */
    userDiscountId.addEventListener("blur", (event) =>{
        if(userDiscountId.value !== ""){ /* user has put info into discount percentage field */
            productIDValidator(event.target);
        }else{
            toggleError(event.target, false);
        }
    } );


    userDiscountPer.addEventListener("blur", (event) =>{
        if(userDiscountPer.value !== ""){ /* user has put info into discount percentage field */
            discountValidator(event.target);
        }else{
            toggleError(event.target, false);
        }
    });

    /*event listener for submit event */

    
    form.addEventListener("submit", (event)=>{
        formSubmitValidate(event);
    });

});

/*let errorList = document.querySelectorAll('.error-message');*/
/* showError is a boolean, true/false */
function toggleError(inputEl, showError){
    /*let spanEl = inputEl.previousElementSibling;*/
    /*if(spanEl.nodeName === "SPAN"){
        spanEl.classList.toggle("hidden");
    }*/
    let error = inputEl.parentNode.querySelector('.error-message');
    //for(let error of errorList){
        if(error.parentNode === inputEl.parentNode){

            if(showError){
                error.classList.remove("hidden");
            }else{
                error.classList.add("hidden");
            }
        }
    //}
}


/* validation: if name empty, no submission allowed, show message */
function productNameValidation(node){
    let userChosenName = node.value;
    /*Not null, not empty string, not only spaces */
    let pattern = /^[a-zA-Z0-9]+[a-zA-Z0-9 ]*$/;
    
    if(!pattern.test(userChosenName)){
        toggleError(node, true); /*error display */
        return false;
    }else{ /*valid*/
        toggleError(node, false);
        return true;
    }
   
};

function productIDValidator(node){
    let userChosenID = node.value;

    /* \w is a regular expression for matching a-zA-Z1-0, no spaces*/
    let pattern = /^[a-zA-Z0-9]{4,8}$/;
    if(pattern.test(userChosenID) && userChosenID.length >= 4 && userChosenID.length <= 8){
        /*correct name value, do nothing */
        toggleError(node, false);
        return true;
    }else{
        toggleError(node, true);
        /*display error */
        return false;
    }
};

function productQuantityValidator(node){
    let userInput = node.value;
    if(isNaN(userInput) || ( (isNaN(userInput)== false) && userInput <= 0)){
        toggleError(node, true);
        return false;
    }else{ /* user quantity value is valid */
        toggleError(node, false);
        return true;
    }
};

function productPriceValidator(node){
    let uprice = node.value;
    if(isNaN(uprice) || ( !isNaN(uprice) && uprice <= 0)){
        toggleError(node, true);
        return false;
    }else{
        toggleError(node, false);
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
        toggleError(node, true);
        return false;
    }else{
        toggleError(node, false);
        return true;
    }
}

function formSubmitValidate(event){
    // event.preventDefault();
    /*validate required fields*/

    let isValid = false;

    if(productNameValidation(userName) && productIDValidator(userID) && productQuantityValidator(userQuantity) && productPriceValidator(userPrice)){
        /* User info is correct, proceed to submit */
        /*write code for submit to server */

        /* if discount field empty */
        if(userDiscountId.value.trim() === "" && userDiscountPer.value.trim() === ""){
            /* validation successful */
            isValid = true;
            /*form.reset();*/
        }
        /* if both discount fields are present */
        else if((userDiscountId.value.trim() !== "" && userDiscountPer.value.trim() !== "") 
        || (userDiscountId.value.trim() !== "" && userDiscountPer.value.trim() === "") 
        ||(userDiscountId.value.trim() === "" && userDiscountPer.value.trim() !== "")){
            /*check valid */
            if( productIDValidator(userDiscountId) === false || discountValidator(userDiscountPer) === false){
                /*NOT valid */
                isValid = false;
                /*event.preventDefault();*/
            }else if(productIDValidator(userDiscountId) === true && discountValidator(userDiscountPer) === true){
                /* validation successful */
                isValid = true;
                /*form.reset();*/
            }
        }
    }else{
        isValid = false;
    }

    if(isValid === false){
        event.preventDefault();
    }/*else{
        form.reset();
    }*/
}

