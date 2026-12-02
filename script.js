
document.addEventListener('DOMContentLoaded', function(){   
    let cartButtons = document.querySelectorAll('.cart');
    let cartText = document.querySelector('.userCart');
    let count = Number(localStorage.getItem('cartCount'));
    let resetButton = document.querySelector('.reset')
    showCart();
    cartButtons.forEach(function(button){
        button.addEventListener('click', userCart)
    })

    if(resetButton){
        resetButton.addEventListener('click', reset)
    }

    function userCart(){
        count = Number(localStorage.getItem('cartCount')) || 0;
        count++;
        localStorage.setItem('cartCount', count);
        showCart();
    }

    function showCart(){
        if(cartText){
            cartText.textContent = `Your Cart: ${count}`
        }
    }

    function reset(){
        count = 0;
        localStorage.setItem('cartCount',count);
        showCart()
    }

    let menuIcon= document.querySelector('.hamburger');
    let menu = document.querySelector('nav ul');

    if(menuIcon){
        menuIcon.addEventListener('click',showMenu)
    }
  
    function showMenu(){
        menu.classList.toggle('open')
    }


    let form = document.querySelector('main form');

    if(form){
        form.addEventListener('submit',checkForm);
    }

    function checkForm(event){
        let valid = true;

        form.querySelectorAll('input').forEach(function(input)){
            let errorBox = input.document.querySelector('.error-message');
            if(!errorBox){
                return;
            }

            if(!input.checkValidity()){
                errorBox.textContent = 'Invalid input';
                valid = false;
            }else{
                errorBox.textContent = '';
            }
            
        }

        if(!valid){
            event.preventDefault();
        }
    }
});




