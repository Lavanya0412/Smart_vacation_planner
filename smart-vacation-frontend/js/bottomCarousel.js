let slideIndex = 0;
const carousel = document.getElementById('bottomCarousel');
const slides = carousel.querySelectorAll('img');
const totalSlides = slides.length;

function showSlide(idx) {
  slideIndex = (idx + totalSlides) % totalSlides;
  carousel.style.transform = `translateX(-${slideIndex * 100}%)`;
}

// Expose moveSlide globally
window.moveSlide = function(n) {
  showSlide(slideIndex + n);
};

setInterval(() => window.moveSlide(1), 5000);

// Set initial position
showSlide(slideIndex);
