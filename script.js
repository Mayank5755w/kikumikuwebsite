// Scroll down
function scrollDown() {
    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });
}

// Floating hearts
setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}, 700);

// 🔊 Play / Pause toggle music
function toggleMusic() {
    const music = document.getElementById("bgMusic");
    const btn = document.getElementById("musicBtn");
    const volumeSlider = document.querySelector("input[type='range']");

    if (music.paused) {
        music.volume = volumeSlider.value;
        music.play();
        btn.innerHTML = "⏸️ Pause Song";
    } else {
        music.pause();
        btn.innerHTML = "▶️ Play Our Song 🎶";
    }
}

// Volume control
function setVolume(value) {
    const music = document.getElementById("bgMusic");
    music.volume = value;
}

// Surprise reveal
function showSurprise() {
    document.getElementById("surprise").classList.remove("hidden");
}

// Typewriter effect
const text = `
From the day you texted me to ask KBC questions,
From the day when we played minecraft,
From the Day we went out together,
From the very time you told me that you wanna play valorant,
I didn’t know it then, but my heart had already started choosing you❤️

From the day when I found out that you like me,
From the days we talked night and days until time stopped making sense,
There were days of laughter,
As well as there were days so happy that it felt like a dream❤️

From the days when we weren't having our best days,
From the days when our energy weren't the same,
From the days when the whole world was against me,
You were there to hold me,hug me and staying by my side❤️

All those days,the moments Krihti
I LOVED YOU❤️
And no matter the distance,
No matter the time,
No matter the place
I will be with you
Holding my cute Bhondu Kiku❤️
Always,Forever❤️
`;

let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 60);
    }
}
typeEffect();

// Scroll reveal animation
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            section.classList.add("active");
        }
    });
});
