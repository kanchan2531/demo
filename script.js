/* ==========================================
   DIGITAL SCRAPBOOK
   script.js
========================================== */

"use strict";

/* ==========================================
   Wait For DOM
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    hideLoader();

    createHearts();

    setupJourneyButton();

    revealOnScroll();

    createProgressBar();

});


/* ==========================================
   Loader
========================================== */
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const intro = document.getElementById("introScreen");

    setTimeout(() => {

        loader.style.display = "none";

        intro.classList.add("show");

        typeStory();

    },2000);

});


function typeStory(){

    document.getElementById("introLine1").innerHTML =
    "✨ Welcome ✨";

    setTimeout(()=>{

        document.getElementById("introLine2").innerHTML =
        "Every Memory Has A Story";

    },1200);

    setTimeout(()=>{

        document.getElementById("introLine3").innerHTML =
        "Today we'll travel through 32 beautiful years filled with love, laughter and unforgettable memories.";

    },2500);

    setTimeout(()=>{

        document.getElementById("enterStory").style.display="inline-block";

    },4200);

}


document.getElementById("enterStory").onclick=()=>{

    document.getElementById("introScreen").style.opacity="0";

    setTimeout(()=>{

        document.getElementById("introScreen").style.display="none";

        document.getElementById("hero").scrollIntoView({

            behavior:"smooth"

        });

    },800);

};
function hideLoader() {

    const loader = document.getElementById("loader");

    if (!loader) return;

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

        }, 1200);

    });

}


/* ==========================================
   Floating Hearts
========================================== */

function createHearts() {

    const container = document.querySelector(".hearts");

    if (!container) return;

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        heart.style.fontSize =
            (18 + Math.random() * 18) + "px";

        heart.style.animationDelay =
            Math.random() * 5 + "s";

        container.appendChild(heart);

    }

}


/* ==========================================
   Journey Button
========================================== */

function setupJourneyButton() {

    const button = document.getElementById("startJourney");

    if (!button) return;

    button.addEventListener("click", () => {

        button.innerHTML = "❤️ Opening Memories...";

        launchConfetti();

        setTimeout(() => {

            document
                .getElementById("chapter1")
                .scrollIntoView({

                    behavior: "smooth"

                });

        }, 700);

    });

}


/* ==========================================
   Reveal Animation
========================================== */

function revealOnScroll() {

    const elements = document.querySelectorAll(

        "section,.memory-card,.story-photo"

    );

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold: 0.2

        }

    );

    elements.forEach(el => {

        observer.observe(el);

    });

}


/* ==========================================
   Progress Bar
========================================== */

function createProgressBar() {

    const progress = document.querySelector(".progress-bar");

    if (!progress) return;

    window.addEventListener("scroll", () => {

        const total =

            document.documentElement.scrollHeight -

            window.innerHeight;

        const percent =

            (window.scrollY / total) * 100;

        progress.style.width = percent + "%";

    });

}


/* ==========================================
   Confetti
========================================== */

function launchConfetti() {

    for (let i = 0; i < 150; i++) {

        const confetti = document.createElement("span");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * window.innerWidth + "px";

        confetti.style.background =
            randomColor();

        confetti.style.animationDuration =
            (3 + Math.random() * 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}


/* ==========================================
   Random Colors
========================================== */

function randomColor() {

    const colors = [

        "#ff4d92",

        "#ff7eb3",

        "#ffd166",

        "#8ec5ff",

        "#ffffff",

        "#ff9ecd"

    ];

    return colors[

        Math.floor(Math.random() * colors.length)

    ];

}


/* ==========================================
   Image Hover Zoom
========================================== */

document.querySelectorAll(".memory-card img")

.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform =

            "scale(1.08)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform =

            "scale(1)";

    });

});


/* ==========================================
   Scroll Indicator Hide
========================================== */

window.addEventListener("scroll", () => {

    const indicator =

        document.querySelector(".scroll-indicator");

    if (!indicator) return;

    if (window.scrollY > 100) {

        indicator.style.opacity = "0";

    }

    else {

        indicator.style.opacity = "1";

    }

});


/* ==========================================
   Console
========================================== */

console.log(

"❤️ Digital Scrapbook Loaded Successfully ❤️"

);

/* ==========================================
   BUTTON ACTIONS
========================================== */

// 🎲 Spin Wheel
/* ==========================================
   MEMORY WHEEL
========================================== */

/* ==========================================
   MEMORY WHEEL (Canvas Version)
========================================== */

const canvas = document.getElementById("wheelCanvas");

if (canvas) {

const ctx = canvas.getContext("2d");

const spinBtn = document.getElementById("spinWheel");
const result = document.getElementById("memoryResult");

const slices = [
{
text:"🎁 Gift Coupon",
memory:"🎉 Congratulations Di! ❤️\nYou won 1 BIG HUG from Kanchan! 🤗",
color:"#FFD6E8"
},

{
text:"🍕 Food Mission",
memory:"😂 Penalty!\nThis weekend you must make my favourite dish. 🍕🍜",
color:"#FFC2DB"
},

{
text:"📸 Selfie Challenge",
memory:"📸 Mission Unlocked!\nMinimum 25 selfies together today. No excuses! 😂",
color:"#FFEAF4"
},

{
text:"🍫 Chocolate Tax",
memory:"🍫 Oops!\nYou owe Kanchan one Dairy Milk Silk. ❤️",
color:"#FFB3D3"
},

{
text:"🎬 Memory Time",
memory:"🎥 Pause everything!\nLet's recreate one childhood photo today. 🥹",
color:"#FFD6E8"
},

{
text:"🎤 Truth Time",
memory:"😜 Challenge!\nTell me one secret you've never told me.",
color:"#FF8FBF"
},
{
text:"🛍️ Shopping Pass",
memory:"🛍️ You have officially won a shopping trip with Kanchan. 💃",
color:"#FFD6E8"
},

{
text:"📞 Call Marathon",
memory:"📞 Tonight's target:\nMinimum 2-hour phone call. 😂",
color:"#FFC2DB"
},

{
text:"👑 Queen Award",
memory:"👑 Achievement Unlocked!\nWorld's Best Didi ❤️",
color:"#FFEAF4"
},

{
text:"🎲 Lucky Spin",
memory:"🤣 Lucky you!\nKanchan has to listen to everything you say today."
},

{
text:"🍰 Cake Time",
memory:"🎂 Reward!\nYou deserve your favourite dessert today. ❤️",
color:"#FFC2DB"
},

{
text:"🤗 Unlimited Hugs",
memory:"🤗 Redeem anytime:\nUnlimited hugs from your little Lakshman. ❤️",
color:"#FFEAF4"
}
];

const total = slices.length;
const arc = (2 * Math.PI) / total;

let startAngle = 0;
let spinning = false;

function drawWheel(){

ctx.clearRect(0,0,420,420);

for(let i=0;i<total;i++){

const angle = startAngle + i*arc;

ctx.beginPath();

ctx.moveTo(210,210);

ctx.arc(210,210,200,angle,angle+arc);

ctx.closePath();

ctx.fillStyle = slices[i].color;

ctx.fill();

ctx.strokeStyle="#ffffff";

ctx.lineWidth=3;

ctx.stroke();

ctx.save();

ctx.translate(210,210);

ctx.rotate(angle+arc/2);

ctx.textAlign="right";

ctx.fillStyle="#444";

ctx.font="bold 18px Poppins";

ctx.fillText(slices[i].text,170,8);

ctx.restore();

}

/* Center Circle */

ctx.beginPath();

ctx.arc(210,210,45,0,Math.PI*2);

ctx.fillStyle="#ffffff";

ctx.fill();

ctx.lineWidth=5;

ctx.strokeStyle="#ff4d92";

ctx.stroke();

ctx.font="40px serif";

ctx.textAlign="center";

ctx.textBaseline="middle";

ctx.fillText("❤️",210,212);

}

drawWheel();

spinBtn.addEventListener("click",()=>{

if(spinning) return;

spinning=true;

spinBtn.disabled=true;

result.innerHTML="🎡 Spinning...";

const winner=Math.floor(Math.random()*total);

const finalAngle=(360*5)+(winner*60)+30;

canvas.style.transition="transform 5s cubic-bezier(.17,.67,.12,.99)";

canvas.style.transform=`rotate(${finalAngle}deg)`;

setTimeout(()=>{

result.innerHTML="✨ "+slices[winner].text;

// result.animate([
// {transform:"scale(.7)",opacity:0},
// {transform:"scale(1.15)",opacity:1},
// {transform:"scale(1)",opacity:1}
// ],{duration:700});

// if(typeof launchConfetti==="function"){
// launchConfetti();
// }

spinBtn.disabled=false;

spinBtn.innerHTML="🎲 Spin Again";

spinning=false;

},5000);
result.innerHTML = `
<div class="reward-card">

<div class="reward-icon">
🏆
</div>

<h2>${slices[winner].text}</h2>

<p>${slices[winner].memory}</p>

</div>
`;

});

}

// 🎁 Open Gift
const openGift = document.getElementById("openGift");

if (openGift) {

    openGift.addEventListener("click", () => {

        const gift = document.getElementById("giftMessage");

        if (gift) {

            gift.style.display = "block";

            gift.scrollIntoView({

                behavior: "smooth"

            });

        }

        openGift.style.display = "none";

        launchConfetti();

    });

}


// 🎆 Celebrate
const celebrateBtn = document.getElementById("celebrateBtn");

if (celebrateBtn) {

    celebrateBtn.addEventListener("click", () => {

        launchConfetti();

        alert("🎉 Happy Birthday Didi ❤️");

    });

}


// ❤️ Watch Again
const restartBtn = document.getElementById("restartJourney");

if (restartBtn) {

    restartBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// 💌 Envelope
const envelope = document.querySelector(".envelope");

if (envelope) {

    envelope.addEventListener("click", () => {

        envelope.classList.toggle("open");

    });

}


// 😂 Quiz
document.querySelectorAll(".quizBtn").forEach(btn => {

    btn.addEventListener("click", () => {

        if (btn.classList.contains("correct")) {

            btn.innerHTML = "✅ Correct";
            btn.style.background = "#4CAF50";

            launchConfetti();

        } else {

            btn.innerHTML = "😂 Try Again";
            btn.style.background = "#ff4d6d";

        }

    });

});


// 💌 Memory Jar
const memoryMessages = [

    "❤️ Every memory with you is my favourite.",

    "😂 Remember our funny fights?",

    "🍕 Pizza tastes better with you.",

    "📸 Every photo tells a beautiful story.",

    "🥹 Thank you for always being there."

];

document.querySelectorAll(".memoryBtn").forEach(btn => {

    btn.addEventListener("click", () => {

        const box = document.getElementById("memoryText");

        if (box) {

            box.innerHTML =
                memoryMessages[Math.floor(Math.random() * memoryMessages.length)];

        }

    });

});