// Hero Image Slider

const heroSlider = document.getElementById("hero-slider");

const heroImages = [

    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900",

    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=900",

    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",

    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900"

];

let currentImage = 0;

function changeHeroImage(){

    currentImage++;

    if(currentImage >= heroImages.length){

        currentImage = 0;

    }

    heroSlider.src = heroImages[currentImage];

}

setInterval(changeHeroImage,3000);
// Flash Sale Countdown

let totalSeconds = 12 * 60 * 60;

function updateCountdown(){

    let hours = Math.floor(totalSeconds / 3600);

    let minutes = Math.floor((totalSeconds % 3600) / 60);

    let seconds = totalSeconds % 60;

    document.getElementById("hours").innerText =
    String(hours).padStart(2,"0");

    document.getElementById("minutes").innerText =
    String(minutes).padStart(2,"0");

    document.getElementById("seconds").innerText =
    String(seconds).padStart(2,"0");

    if(totalSeconds > 0){

        totalSeconds--;

    }

}

setInterval(updateCountdown,1000);
// Newsletter

const newsletterForm = document.getElementById("newsletter-form");

newsletterForm.addEventListener("submit",function(event){

    event.preventDefault();

    const email = document.getElementById("email").value;

    if(email === ""){

        alert("Please enter your email.");

    }

    else{

        alert("Thank you for subscribing.");

        newsletterForm.reset();

    }

});
// Cart Counter

let cartCount = 0;

const cartButton = document.querySelector(".cart-count");

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(function(button){

    button.addEventListener("click",function(){

        cartCount++;

        cartButton.innerText = cartCount;

        alert("Product Added To Cart");

    });

});
// Buy Now

const buyButtons = document.querySelectorAll(".buy-now");

buyButtons.forEach(function(button){

    button.addEventListener("click",function(){

        window.location.href="pages/checkout.html";

    });

});
// Product Search

const searchBox = document.getElementById("search");

const products = document.querySelectorAll(".search-item");

searchBox.addEventListener("keyup", function () {

    const searchValue = searchBox.value.toLowerCase();

    products.forEach(function (product) {

        const productText = product.innerText.toLowerCase();

        if (productText.includes(searchValue)) {

            product.style.display = "block";

        }

        else {

            product.style.display = "none";

        }

    });

});