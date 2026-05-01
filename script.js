/* ===========================
   PORTFOLIO JAVASCRIPT
=========================== */

/* ========= MOBILE MENU ========= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="ri-close-line"></i>';
    } else {
        menuBtn.innerHTML = '<i class="ri-menu-3-line"></i>';
    }
});

/* ========= CLOSE MENU ON CLICK ========= */

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="ri-menu-3-line"></i>';
    });
});

/* ========= NAVBAR SCROLL EFFECT ========= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.style.background = "rgba(5, 8, 22, 0.85)";
        navbar.style.boxShadow = "0 0 25px rgba(0,0,0,0.3)";
    }else{
        navbar.style.background = "rgba(0,0,0,0.25)";
        navbar.style.boxShadow = "none";
    }

});

/* ========= TYPING EFFECT ========= */

const typingTexts = [
    "Web Developer",
    "CSE Student",
    "Frontend Developer",
    "Tech Enthusiast",
    "Future Software Engineer"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.createElement("span");

typingElement.classList.add("typing-text");

const heroHeading = document.querySelector(".hero-text h1");

const typingDiv = document.createElement("div");

typingDiv.classList.add("typing-container");

typingDiv.appendChild(typingElement);

heroHeading.insertAdjacentElement("afterend", typingDiv);

function typeEffect(){

    if(charIndex < typingTexts[textIndex].length){

        typingElement.textContent += typingTexts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }else{

        setTimeout(eraseEffect, 1800);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        typingElement.textContent = typingTexts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 60);

    }else{

        textIndex++;

        if(textIndex >= typingTexts.length){
            textIndex = 0;
        }

        setTimeout(typeEffect, 500);

    }

}

document.addEventListener("DOMContentLoaded", () => {

    if(typingTexts.length){
        setTimeout(typeEffect, 1000);
    }

});

/* ========= SCROLL PROGRESS BAR ========= */

const progressBar = document.createElement("div");

progressBar.classList.add("scroll-progress");

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollTop = document.documentElement.scrollTop;

    const progress = (scrollTop / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

/* ========= CUSTOM CURSOR ========= */

const cursor = document.createElement("div");

cursor.classList.add("custom-cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

/* ========= CURSOR HOVER EFFECT ========= */

const hoverItems = document.querySelectorAll(
    "a, button, .project-card, .skill-card, .feature-card, .glass-box"
);

hoverItems.forEach(item => {

    item.addEventListener("mouseenter", () => {
        cursor.classList.add("cursor-grow");
    });

    item.addEventListener("mouseleave", () => {
        cursor.classList.remove("cursor-grow");
    });

});

/* ========= REVEAL ANIMATION ========= */

const revealElements = document.querySelectorAll(
    ".project-card, .skill-card, .feature-card, .glass-box"
);

window.addEventListener("scroll", revealOnScroll);

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < windowHeight - 80){

            el.classList.add("show");

        }

    });

}

revealOnScroll();

/* ========= PARTICLE BACKGROUND ========= */

const canvas = document.createElement("canvas");

canvas.id = "particle-canvas";

document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {

    constructor(){

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 2 + 1;

        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;

    }

    update(){

        this.x += this.speedX;
        this.y += this.speedY;

        if(this.x > canvas.width) this.x = 0;
        if(this.x < 0) this.x = canvas.width;

        if(this.y > canvas.height) this.y = 0;
        if(this.y < 0) this.y = canvas.height;

    }

    draw(){

        ctx.fillStyle = "rgba(0,229,255,0.5)";

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fill();

    }

}

function initParticles(){

    particlesArray = [];

    for(let i = 0; i < 80; i++){

        particlesArray.push(new Particle());

    }

}

initParticles();

function animateParticles(){

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesArray.forEach(particle => {

        particle.update();
        particle.draw();

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();

/* ========= RESIZE CANVAS ========= */

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    initParticles();

});

/* ========= SMOOTH SCROLL ========= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

/* ========= LOADING SCREEN ========= */

const loader = document.createElement("div");

loader.classList.add("loader");

loader.innerHTML = `
    <div class="loader-content">
        <div class="loader-circle"></div>
        <h2>Loading Portfolio...</h2>
    </div>
`;

document.body.appendChild(loader);

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("loader-hide");

    }, 1500);

});

/* ========= CONSOLE MESSAGE ========= */

console.log(
    "%c Welcome To Tanvir's Portfolio ",
    "color:#00e5ff; font-size:20px; font-weight:bold;"
);

console.log(
    "%c Designed With Modern Technology 🚀",
    "color:#ffffff; font-size:14px;"
);