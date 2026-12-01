
document.addEventListener('DOMContentLoaded', function(){   
    let cartButtons = document.querySelectorAll('.cart');
    let cartText = document.querySelector('.userCart');
    let count = Number(localStorage.getItem('cartCount'));
    showCart();
    cartButtons.forEach(function(button){
        button.addEventListener('click', userCart)
    })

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
});




