/* ==========================================
   I'M SORRY WEBSITE
   SCRIPT.JS PART 1
   Made by Waleed 
========================================== */

"use strict";

/* ==========================
GET ELEMENTS
========================== */

const loader = document.getElementById("loader");
const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".nextBtn");
const restartBtn = document.getElementById("restartBtn");
const typingText = document.getElementById("typingText");

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

/* ==========================
LOADER
========================== */

window.addEventListener("load", () => {

setTimeout(() => {

loader.style.opacity = "0";
loader.style.visibility = "hidden";
loader.style.pointerEvents = "none";

}, 1800);

});

/* ==========================
PAGE CHANGE
========================== */

function showPage(pageId){

pages.forEach(page=>{

page.classList.remove("active");

});

const target=document.getElementById(pageId);

if(target){

target.classList.add("active");

window.scrollTo({

top:0,
behavior:"smooth"

});

}

}

/* ==========================
NEXT BUTTONS
========================== */

nextBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

const next=btn.dataset.next;

showPage(next);

if(next==="page2"){

startTyping();

}

});

});

/* ==========================
RESTART
========================== */

if(restartBtn){

restartBtn.addEventListener("click",()=>{

showPage("page1");

});

}

/* ==========================
TYPEWRITER LETTER
========================== */

const message = `Jan...

Main dil se maafi chahta hoon.

Main jaanta hoon ke maine tumhe hurt kiya.

Mujhe har din sirf tumhari hi fikr rehti hai.

Main tumse bohot pyar karta hoon.

Tumhe khone se bohot darta hoon.

Main tumhare baghair ek pal bhi nahi reh sakta.

Agar mumkin ho...

to mujhe ek aur mauka de do.

I Love You Forever `;

let textIndex = 0;
let typingStarted = false;

function startTyping(){

if(typingStarted) return;

typingStarted = true;

typingText.innerHTML = "";

typeLetter();

}

function typeLetter(){

if(textIndex < message.length){

typingText.innerHTML += message.charAt(textIndex);

textIndex++;

setTimeout(typeLetter,35);

}

}

/* ==========================
MUSIC
========================== */

musicBtn.addEventListener("click",()=>{

if(bgMusic.paused){

bgMusic.play().catch(()=>{});

musicBtn.innerHTML="";

}else{

bgMusic.pause();

musicBtn.innerHTML="";

}

});

/* ==========================
AUTO PLAY
========================== */

document.body.addEventListener("click",()=>{

if(bgMusic.paused){

bgMusic.play().catch(()=>{});

musicBtn.innerHTML="";

}

},{once:true});

console.log("Script Part 1 Loaded ");
/* ==========================================
   SCRIPT.JS PART 2
   PREMIUM GALLERY
========================================== */

/* ==========================
GALLERY ELEMENTS
========================== */

const galleryImage = document.getElementById("galleryImage");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");
const photoCount = document.getElementById("photoCount");

/* ==========================
PHOTO LIST
========================== */

const photos = [
"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg",
"photo5.jpg"
];

let currentPhoto = 0;

/* ==========================
UPDATE PHOTO
========================== */

function updatePhoto(){

if(!galleryImage) return;

galleryImage.style.opacity = "0";
galleryImage.style.transform = "scale(.96)";

setTimeout(()=>{

galleryImage.src = photos[currentPhoto];

photoCount.textContent =
`${currentPhoto + 1} / ${photos.length}`;

galleryImage.style.opacity = "1";
galleryImage.style.transform = "scale(1)";

},250);

}

/* ==========================
NEXT PHOTO
========================== */

if(nextPhoto){

nextPhoto.addEventListener("click",()=>{

currentPhoto++;

if(currentPhoto >= photos.length){

currentPhoto = 0;

}

updatePhoto();

});

}

/* ==========================
PREVIOUS PHOTO
========================== */

if(prevPhoto){

prevPhoto.addEventListener("click",()=>{

currentPhoto--;

if(currentPhoto < 0){

currentPhoto = photos.length - 1;

}

updatePhoto();

});

}

/* ==========================
AUTO SLIDE
========================== */

setInterval(()=>{

const activePage = document.querySelector(".page.active");

if(activePage && activePage.id === "page3"){

currentPhoto++;

if(currentPhoto >= photos.length){

currentPhoto = 0;

}

updatePhoto();

}

},5000);

/* ==========================
MOBILE SWIPE
========================== */

let touchStartX = 0;

if(galleryImage){

galleryImage.addEventListener("touchstart",(e)=>{

touchStartX = e.touches[0].clientX;

});

galleryImage.addEventListener("touchend",(e)=>{

const touchEndX = e.changedTouches[0].clientX;

const diff = touchStartX - touchEndX;

if(Math.abs(diff) < 50) return;

if(diff > 0){

nextPhoto.click();

}else{

prevPhoto.click();

}

});

}

/* ==========================
KEYBOARD SUPPORT
========================== */

document.addEventListener("keydown",(e)=>{

const activePage = document.querySelector(".page.active");

if(!activePage || activePage.id !== "page3") return;

if(e.key === "ArrowRight"){

nextPhoto.click();

}

if(e.key === "ArrowLeft"){

prevPhoto.click();

}

});

/* ==========================
PRELOAD IMAGES
========================== */

photos.forEach(photo=>{

const img = new Image();

img.src = photo;

});

/* ==========================
START
========================== */

updatePhoto();

console.log("Gallery Loaded ");
/* ==========================================
   SCRIPT.JS PART 3 (FINAL)
   Made by Waleed 
========================================== */

/* ==========================
FLOATING HEARTS
========================== */

const heartsContainer =
document.getElementById("heartsContainer");

function createHeart(){

if(!heartsContainer) return;

const heart=document.createElement("div");

heart.className="floatingHeart";

heart.innerHTML = "&#10084;&#65039;";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.animationDuration=
(5+Math.random()*3)+"s";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,800);

/* ==========================
FLOWERS
========================== */

const petalsContainer=
document.getElementById("petalsContainer");

const flowers = [
"&#127801;",
"&#127800;",
"&#127802;",
"&#129704;"
];

function createFlower(){

if(!petalsContainer) return;

const flower=document.createElement("div");

flower.className="flower";

flower.innerHTML=
flowers[Math.floor(Math.random()*flowers.length)];

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=
(7+Math.random()*4)+"s";

petalsContainer.appendChild(flower);

setTimeout(()=>{

flower.remove();

},10000);

}

setInterval(createFlower,1700);

/* ==========================
SPARKLES
========================== */

const sparkleContainer=
document.getElementById("sparkleContainer");

function createSparkle(){

if(!sparkleContainer) return;

const sparkle=document.createElement("div");

sparkle.className="sparkle";

sparkle.style.left=
Math.random()*100+"vw";

sparkle.style.top=
Math.random()*100+"vh";

sparkleContainer.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},2000);

}

setInterval(createSparkle,250);

/* ==========================
RAIN
========================== */

const rain=
document.getElementById("rain");

if(rain){

for(let i=0;i<120;i++){

const drop=
document.createElement("div");

drop.className="rainDrop";

drop.style.left=
Math.random()*100+"vw";

drop.style.animationDelay=
Math.random()*2+"s";

drop.style.animationDuration=
(0.8+Math.random())+"s";

rain.appendChild(drop);

}

}

/* ==========================
FINAL HEART BURST
========================== */

const finalButton=
document.querySelector('[data-next="page6"]');

if(finalButton){

finalButton.addEventListener("click",()=>{

for(let i=0;i<40;i++){

setTimeout(createHeart,i*70);

}

});

}

/* ==========================
PAGE ANIMATION
========================== */

pages.forEach(page=>{

page.style.transition=
".5s ease";

});

/* ==========================
AUTO SCROLL TOP
========================== */

window.addEventListener("hashchange",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ==========================
READY
========================== */

console.clear();

console.log("%c I'M SORRY WEBSITE ",
"color:#ff4d6d;font-size:22px;font-weight:bold;");

console.log("%cMade by Waleed ",
"color:#ffffff;font-size:16px;");

console.log("%cPremium Edition Loaded",
"color:#00ff99;font-size:14px;");