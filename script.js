
const hearts = document.querySelector(".hearts");

const music = document.getElementById("music");
const musicToggle = document.getElementById("musicToggle");

function createHeart() {
  const heart = document.createElement("span");

  heart.className = "heart";
  heart.textContent = ["♡", "♥", "୨୧"][
    Math.floor(Math.random() * 3)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 14000);
}

setInterval(createHeart, 800);

// Xatga o'tish
document.getElementById("openLetter").addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({
    behavior: "smooth"
  });
});

// Musiqani yoqish va o'chirish
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.textContent = "♫ Musiqani to'xtatish";
    } catch (error) {
      alert("Musiqa faylini music papkasiga joylang!");
    }
  } else {
    music.pause();
    musicToggle.textContent = "♫ Musiqani yoqish";
  }
});

// Sahifa boshiga qaytish
document.getElementById("backTop").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
