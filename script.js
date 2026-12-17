const photos = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");
const bigImage = document.getElementById("bigImage");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;

// Open image
photos.forEach(function(photo, index) {

    photo.addEventListener("click", function() {

        currentIndex = index;

        bigImage.src = photos[currentIndex].src;

        lightbox.classList.add("show");

    });

});

// Next image
nextBtn.addEventListener("click", function() {

    currentIndex++;

    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }

    bigImage.src = photos[currentIndex].src;

});

// Previous image
prevBtn.addEventListener("click", function() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = photos.length - 1;
    }

    bigImage.src = photos[currentIndex].src;

});

// Close image
closeBtn.addEventListener("click", function() {

    lightbox.classList.remove("show");

});