/* ============================================
   CUSTOM CURSOR
   ============================================ */
const dot = document.getElementById("cursor-dot");
const ring = document.getElementById("cursor-ring");

if (dot && ring && window.matchMedia("(min-width: 861px)").matches) {
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll("a, button, .card").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
  });
}
// ============================================
// Navigation Sheet Logic
// ============================================
const menubtn = document.getElementById("menu-bar-but");
const closebtn = document.getElementById("more-close");
const overlay = document.getElementById("more-sheet-overlay");

function openMenu() {
    overlay.classList.add("open");
}

function closeMenu() {
    overlay.classList.remove("open");
}

menubtn.addEventListener("click", openMenu);
closebtn.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);


// ============================================
// RESORT Cards & Overlays Logic (Direct Functions)
// ============================================

//CARDS
const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");
const card3 = document.getElementById("card3");
const card4 = document.getElementById("card4");
const card5 = document.getElementById("card5");
const card6 = document.getElementById("card6");

//Overlays
const lay1 = document.getElementById("lay-for-card1");
const lay2 = document.getElementById("lay-for-card2");
const lay3 = document.getElementById("lay-for-card3");
const lay4 = document.getElementById("lay-for-card4");
const lay5 = document.getElementById("lay-for-card5");
const lay6 = document.getElementById("lay-for-card6");

//MODELS
const closeBtn1 = lay1.querySelector(".card-close-btn");
const closeBtn2 = lay2.querySelector(".card-close-btn");
const closeBtn3 = lay3.querySelector(".card-close-btn");
const closeBtn4 = lay4.querySelector(".card-close-btn");
const closeBtn5 = lay5.querySelector(".card-close-btn");
const closeBtn6 = lay6.querySelector(".card-close-btn");


// --- Card 1 ---
function openCard1() {
    card1.classList.add("active");
    lay1.classList.add("open");
}
function closeCard1() {
    card1.classList.remove("active");
    lay1.classList.remove("open");
}
card1.addEventListener("click", openCard1);
closeBtn1.addEventListener("click", closeCard1);
lay1.addEventListener("click", function(e) {
    if (e.target === lay1) closeCard1();
});


// --- Card 2 ---
function openCard2() {
    card2.classList.add("active");
    lay2.classList.add("open");
}
function closeCard2() {
    card2.classList.remove("active");
    lay2.classList.remove("open");
}
card2.addEventListener("click", openCard2);
closeBtn2.addEventListener("click", closeCard2);
lay2.addEventListener("click", function(e) {
    if (e.target === lay2) closeCard2();
});


// --- Card 3 ---
function openCard3() {
    card3.classList.add("active");
    lay3.classList.add("open");
}
function closeCard3() {
    card3.classList.remove("active");
    lay3.classList.remove("open");
}
card3.addEventListener("click", openCard3);
closeBtn3.addEventListener("click", closeCard3);
lay3.addEventListener("click", function(e) {
    if (e.target === lay3) closeCard3();
});


// --- Card 4 ---
function openCard4() {
    card4.classList.add("active");
    lay4.classList.add("open");
}
function closeCard4() {
    card4.classList.remove("active");
    lay4.classList.remove("open");
}
card4.addEventListener("click", openCard4);
closeBtn4.addEventListener("click", closeCard4);
lay4.addEventListener("click", function(e) {
    if (e.target === lay4) closeCard4();
});


// --- Card 5 ---
function openCard5() {
    card5.classList.add("active");
    lay5.classList.add("open");
}
function closeCard5() {
    card5.classList.remove("active");
    lay5.classList.remove("open");
}
card5.addEventListener("click", openCard5);
closeBtn5.addEventListener("click", closeCard5);
lay5.addEventListener("click", function(e) {
    if (e.target === lay5) closeCard5();
});


// --- Card 6 ---
function openCard6() {
    card6.classList.add("active");
    lay6.classList.add("open");
}
function closeCard6() {
    card6.classList.remove("active");
    lay6.classList.remove("open");
}
card6.addEventListener("click", openCard6);
closeBtn6.addEventListener("click", closeCard6);
lay6.addEventListener("click", function(e) {
    if (e.target === lay6) closeCard6();
});

// ============================================
// Hotel Cards & Overlays Logic (Direct Functions)
// ============================================

const hCard1 = document.getElementById("hotel-card1");
const hCard2 = document.getElementById("hotel-card2");
const hCard3 = document.getElementById("hotel-card3");
const hCard4 = document.getElementById("hotel-card4");
const hCard5 = document.getElementById("hotel-card5");
const hCard6 = document.getElementById("hotel-card6");

const hLay1 = document.getElementById("lay-for-hotel1");
const hLay2 = document.getElementById("lay-for-hotel2");
const hLay3 = document.getElementById("lay-for-hotel3");
const hLay4 = document.getElementById("lay-for-hotel4");
const hLay5 = document.getElementById("lay-for-hotel5");
const hLay6 = document.getElementById("lay-for-hotel6");

const hClose1 = hLay1.querySelector(".card-close-btn");
const hClose2 = hLay2.querySelector(".card-close-btn");
const hClose3 = hLay3.querySelector(".card-close-btn");
const hClose4 = hLay4.querySelector(".card-close-btn");
const hClose5 = hLay5.querySelector(".card-close-btn");
const hClose6 = hLay6.querySelector(".card-close-btn");

// --- Hotel 1 ---
function openHotel1() { hCard1.classList.add("active"); hLay1.classList.add("open"); }
function closeHotel1() { hCard1.classList.remove("active"); hLay1.classList.remove("open"); }
hCard1.addEventListener("click", openHotel1);
hClose1.addEventListener("click", closeHotel1);
hLay1.addEventListener("click", function(e) { if (e.target === hLay1) closeHotel1(); });

// --- Hotel 2 ---
function openHotel2() { hCard2.classList.add("active"); hLay2.classList.add("open"); }
function closeHotel2() { hCard2.classList.remove("active"); hLay2.classList.remove("open"); }
hCard2.addEventListener("click", openHotel2);
hClose2.addEventListener("click", closeHotel2);
hLay2.addEventListener("click", function(e) { if (e.target === hLay2) closeHotel2(); });

// --- Hotel 3 ---
function openHotel3() { hCard3.classList.add("active"); hLay3.classList.add("open"); }
function closeHotel3() { hCard3.classList.remove("active"); hLay3.classList.remove("open"); }
hCard3.addEventListener("click", openHotel3);
hClose3.addEventListener("click", closeHotel3);
hLay3.addEventListener("click", function(e) { if (e.target === hLay3) closeHotel3(); });

// --- Hotel 4 ---
function openHotel4() { hCard4.classList.add("active"); hLay4.classList.add("open"); }
function closeHotel4() { hCard4.classList.remove("active"); hLay4.classList.remove("open"); }
hCard4.addEventListener("click", openHotel4);
hClose4.addEventListener("click", closeHotel4);
hLay4.addEventListener("click", function(e) { if (e.target === hLay4) closeHotel4(); });

// --- Hotel 5 ---
function openHotel5() { hCard5.classList.add("active"); hLay5.classList.add("open"); }
function closeHotel5() { hCard5.classList.remove("active"); hLay5.classList.remove("open"); }
hCard5.addEventListener("click", openHotel5);
hClose5.addEventListener("click", closeHotel5);
hLay5.addEventListener("click", function(e) { if (e.target === hLay5) closeHotel5(); });

// --- Hotel 6 ---
function openHotel6() { hCard6.classList.add("active"); hLay6.classList.add("open"); }
function closeHotel6() { hCard6.classList.remove("active"); hLay6.classList.remove("open"); }
hCard6.addEventListener("click", openHotel6);
hClose6.addEventListener("click", closeHotel6);
hLay6.addEventListener("click", function(e) { if (e.target === hLay6) closeHotel6(); });



