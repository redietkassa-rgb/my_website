



const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}


const welcomePopup = document.getElementById("welcome-popup");
const welcomeClose = document.getElementById("welcome-close");
const welcomeEnter = document.getElementById("welcome-enter");

if (welcomePopup) {
    setTimeout(function () {
        welcomePopup.classList.add("show");
    }, 500);
}

if (welcomeClose) {
    welcomeClose.addEventListener("click", function () {
        welcomePopup.classList.remove("show");
    });
}

if (welcomeEnter) {
    welcomeEnter.addEventListener("click", function () {
        welcomePopup.classList.remove("show");
    });
}


const galleryImages = document.querySelectorAll(".gallery-item img");
const imageViewer = document.getElementById("image-viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerClose = document.getElementById("viewer-close");

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        viewerImage.src = image.src;
        imageViewer.classList.add("active");
    });
});

viewerClose.addEventListener("click", function() {
    imageViewer.classList.remove("active");
});

imageViewer.addEventListener("click", function(event) {
    if (event.target === imageViewer) {
        imageViewer.classList.remove("active");
    }
});