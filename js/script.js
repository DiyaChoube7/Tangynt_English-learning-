// -------------------------------------------- MENU & SLIDER ------------------------


const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

/* SHOW SLIDE */

function showSlide(index){

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

/* AUTO SLIDE */

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

/* CHANGE EVERY 4 SEC */

setInterval(nextSlide, 4000);

/* DOT CLICK */

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentSlide = index;

        showSlide(currentSlide);

    });

});


// menu

/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");

const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

});


/* MOBILE DROPDOWN */

const mobileDropdownBtn = document.getElementById("mobileDropdownBtn");

const mobileDropdownContent = document.getElementById("mobileDropdownContent");

mobileDropdownBtn.addEventListener("click", () => {

    mobileDropdownContent.classList.toggle("active");

});



// --------------------------------------------- OUR MODULES -------------------------

const slider = document.getElementById("moduleSlider");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");

/* NEXT */

nextBtn.addEventListener("click", () => {

    slider.scrollBy({
        left: 350,
        behavior: "smooth"
    });

});

/* PREVIOUS */

prevBtn.addEventListener("click", () => {

    slider.scrollBy({
        left: -350,
        behavior: "smooth"
    });

});






// -------------------- SPECTRUM OF ENGLISH LANGUAGE ---------------------------------------- 


const tgCards = document.querySelectorAll(".tg-card");
const tgItems = document.querySelectorAll(".tg-item");
const tgArrow = document.querySelector(".tg-svg-arrow");
const tgBottomText = document.querySelector(".tg-bottom-text h1");

// =========================
// Card Hover Animation
// =========================

tgCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-12px)";

        card.style.boxShadow =
            "0 22px 45px rgba(125, 60, 181, 0.18)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0px)";

        card.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.06)";
    });

});


// Item Hover Effect


tgItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        item.style.transform = "translateX(8px)";
        item.style.transition = "0.4s ease";

    });

    item.addEventListener("mouseleave", () => {

        item.style.transform = "translateX(0px)";

    });

});

// =========================
// Arrow Hover Animation
// =========================

tgArrow.addEventListener("mouseenter", () => {

    tgArrow.style.transform =
        "scale(1.08)";

    tgArrow.style.transition =
        "0.5s ease";

});

tgArrow.addEventListener("mouseleave", () => {

    tgArrow.style.transform =
        "scale(1)";

});

// =========================
// Scroll Reveal Animation
// =========================

const revealElements = document.querySelectorAll(
    ".tg-card, .tg-heading, .tg-bottom-text, .tg-animation"
);

const tgRevealOnScroll = () => {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";

            element.style.transform =
                "translateY(0px)";

        }

    });

};

window.addEventListener(
    "scroll",
    tgRevealOnScroll
);

tgRevealOnScroll();

// =========================
// Initial Hidden State
// =========================

revealElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(60px)";

    element.style.transition =
        "all 1s ease";

});

// =========================
// Floating Animation
// =========================

const tgIcons = document.querySelectorAll(
    ".tg-card-icon"
);

tgIcons.forEach((icon, index) => {

    icon.animate(

        [
            {
                transform: "translateY(0px)"
            },

            {
                transform: "translateY(-10px)"
            },

            {
                transform: "translateY(0px)"
            }

        ],

        {
            duration: 3000 + (index * 500),
            iterations: Infinity
        }

    );

});


// Bottom Text Typing Effect


const tgText =
    "WE SEAMLESSLY CONNECT BOTH THE ENDS";

tgBottomText.innerHTML = "";

let tgIndex = 0;

function tgTypeWriter() {

    if (tgIndex < tgText.length) {

        tgBottomText.innerHTML +=
            tgText.charAt(tgIndex);

        tgIndex++;

        setTimeout(
            tgTypeWriter,
            70
        );
    }
}

window.addEventListener(
    "load",
    tgTypeWriter
);


// Smooth Arrow Pulse


setInterval(() => {

    tgArrow.style.filter =
        "drop-shadow(0 0 18px rgba(125,60,181,0.18))";

    setTimeout(() => {

        tgArrow.style.filter =
            "drop-shadow(0 0 0px rgba(125,60,181,0))";

    }, 800);

}, 1800);

// =========================
// Mouse Move 3D Effect
// =========================

tgCards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / 25);

        const rotateY =
            ((centerX - x) / 25);

        card.style.transform =
            `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
            `;
    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "rotateX(0deg) rotateY(0deg) translateY(0px)";

    });

});


// --------------------------------------------------------footer------------------------------------

document.addEventListener("DOMContentLoaded", () => {

    // Social Icon Hover Animation
    const socialIcons = document.querySelectorAll(".tg-social-icons a");

    socialIcons.forEach((icon) => {

        icon.addEventListener("mouseenter", () => {
            icon.style.transform = "translateY(-6px) scale(1.1)";
        });

        icon.addEventListener("mouseleave", () => {
            icon.style.transform = "translateY(0px) scale(1)";
        });

    });

});

