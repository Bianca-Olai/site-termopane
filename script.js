document.addEventListener("DOMContentLoaded", () => {

    // Hamburger
    const hamburger = document.querySelector(".hamburger");
    const navLink = document.querySelector(".nav-link");
    hamburger.addEventListener("click", () => {
        navLink.classList.toggle("active");
    });

    // Slider
    const slides = document.querySelectorAll('.doors-slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let current = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            slide.style.pointerEvents = 'none'; // dezactivează click-ul pe cele invizibile
            if (i === index) {
                slide.classList.add('active');
                slide.style.pointerEvents = 'auto'; // doar imaginea activă poate fi clickată
                slide.style.cursor = 'pointer';
            }
        });
    }

    prevBtn.addEventListener('click', () => {
        current--;
        if (current < 0) current = slides.length - 1;
        showSlide(current);
    });

    nextBtn.addEventListener('click', () => {
        current++;
        if (current >= slides.length) current = 0;
        showSlide(current);
    });

    setInterval(() => {
        current++;
        if (current >= slides.length) current = 0;
        showSlide(current);
    }, 5000);

    showSlide(current); 

    // Lightbox
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");

    slides.forEach(slide => {
        slide.addEventListener("click", () => {
            lightbox.style.display = "block";
            lightboxImg.src = slide.src;
        });
    });

    closeBtn.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = "none";
        }
    });

    //Geamuri
    const windowSlides = document.querySelectorAll('.windows-slide');
    const prevW = document.querySelector('.prev-w');
    const nextW = document.querySelector('.next-w');
    let currentW = 0;

    function showWindowSlide(index) {
        windowSlides.forEach((slide, i) => {
            slide.classList.remove('active');
            slide.style.pointerEvents = 'none';
            if(i === index){
                slide.classList.add('active');
                slide.style.pointerEvents = 'auto';
                slide.style.cursor = 'pointer';
            }
        });
    }

    prevW.addEventListener('click', () => {
        currentW--;
        if(currentW < 0) currentW = windowSlides.length - 1;
        showWindowSlide(currentW);
    });

    nextW.addEventListener('click', () => {
        currentW++;
        if(currentW >= windowSlides.length) currentW = 0;
        showWindowSlide(currentW);
    });

    setInterval(() => {
        currentW++;
        if(currentW >= windowSlides.length) currentW = 0;
        showWindowSlide(currentW);
    }, 5000);

    showWindowSlide(currentW);

    // Lightbox pentru geamuri
    windowSlides.forEach(slide => {
        slide.addEventListener('click', () => {
            lightbox.style.display = "block";
            lightboxImg.src = slide.src;
        });
    });

});