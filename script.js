// ==========================
// STICKY NAVBAR
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.background = "#111827";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";

    }else{

        header.style.background = "transparent";
        header.style.boxShadow = "none";

    }

});

// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

target.scrollIntoView({

behavior:"smooth"

});

});

});

// ==========================
// ACTIVE NAVBAR
// ==========================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ==========================
// SCROLL TO TOP
// ==========================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

// ==========================
// FADE IN ON SCROLL
// ==========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

const hidden=document.querySelectorAll(".food-card,.why-card,.review-card,.gallery-container img,.about-image,.about-text");

hidden.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

// ==========================
// GALLERY CLICK EFFECT
// ==========================

const gallery=document.querySelectorAll(".gallery-container img");

gallery.forEach(img=>{

img.addEventListener("click",()=>{

img.style.transform="scale(1.1)";

setTimeout(()=>{

img.style.transform="scale(1)";

},300);

});

});

// ==========================
// BUTTON HOVER
// ==========================

const buttons=document.querySelectorAll(".btn,.btn-outline,.contact-btn,.order-btn");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0px)";

});

});

// ==========================
// COUNTER ANIMATION
// ==========================

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

counter.innerText="0";

const updateCounter=()=>{

const target=+counter.getAttribute("data-target");

const c=+counter.innerText;

const increment=target/150;

if(c<target){

counter.innerText=`${Math.ceil(c+increment)}`;

setTimeout(updateCounter,20);

}else{

counter.innerText=target;

}

}

updateCounter();

});

// ==========================
// LOADING EFFECT
// ==========================

window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition="opacity 1s";

document.body.style.opacity="1";

},100);

});

// ==========================
// CONSOLE MESSAGE
// ==========================

console.log("🍽 Hotel Sailila Premium Website Loaded Successfully"); 