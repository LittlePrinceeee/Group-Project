
let userName = document.getElementById("uname");
let userID = document.getElementById("uid");
let userQuantity = document.getElementById("uquantity");
let userPrice = document.getElementById("uprice");
let userDiscountId = document.querySelector('[name="discountId"]');
let userDiscountPer = document.querySelector('[name="percentage"]');
let form = document.querySelector('form');


let allErrorMessages = document.querySelectorAll('.error-message');
for(message in allErrorMessages){

    /*make error messages hidden */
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
        }
        /*do nothing */
    } );


    userDiscountPer.addEventListener("blur", (event) =>{
        if(userDiscountPer.value !== ""){ /* user has put info into discount percentage field */
            discountValidator(event.target);
        }
    });

    /*event listener for submit event */

    
    form.addEventListener("submit", (event)=>{
        formSubmitValidate(event);
    });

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

            /* DO error.setAttribute() or removeAttribute() 
            instead of toggle*/
            error.toggleAttribute("hidden");
        }
    //}
}


/* validation: if name empty, no submission allowed, show message */
function productNameValidation(node){
    let userChosenName = node.value;
    /*Not null, not empty string, not only spaces */
    let pattern = /^[a-zA-Z0-9]+[a-zA-Z0-9 ]*$/;
    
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
    let pattern = /^[a-zA-Z0-9]{4,8}$/;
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

function formSubmitValidate(event){
    event.preventDefault();
    /*validate required fields*/
    if(productNameValidation(userName) && productIDValidator(userID) && productQuantityValidator(userQuantity) && productPriceValidator(userPrice)){
        /* User info is correct, proceed to submit */
        /*write code for submit to server */

        /* if discount field empty */
        if(userDiscountId.value.trim() === "" && userDiscountPer.value.trim() === ""){
            /* validation successful */
            form.reset();
        }
        /* if both discount fields are present */
        else if((userDiscountId.value.trim() !== "" && userDiscountPer.value.trim() !== "") 
        || (userDiscountId.value.trim() !== "" && userDiscountPer.value.trim() === "") 
        ||(userDiscountId.value.trim() === "" && userDiscountPer.value.trim() !== "")){
            /*check valid */
            if( productIDValidator(userDiscountId) === false || discountValidator(userDiscountPer) === false){
                /*NOT valid */
            }else if(productIDValidator(userDiscountId) === true && discountValidator(userDiscountPer) === true){
                /* validation successful */
                form.reset();
            }
        }
    }
}

