// ===== MONEY COUNTER =====
let target = 5000000;
let cash = 0;

function animateMoney() {
  const el = document.getElementById("cash");
  const step = target / 100;

  const interval = setInterval(() => {
    cash += step;
    el.innerText = Math.floor(cash).toLocaleString();

    if (cash >= target) {
      el.innerText = target.toLocaleString();
      clearInterval(interval);
    }
  }, 20);
}

// ===== POWER IGNITE =====
function ignite() {
  document.body.classList.add("ignite");
  animateMoney();
  newQuote();

  setTimeout(() => {
    document.body.classList.remove("ignite");
  }, 500);
}

// ===== QUOTES =====
const quotes = [
  "While they sleep, I build.",
  "Power is calm.",
  "Speed outside. Control inside.",
  "Money follows discipline.",
  "No love. Just legacy."
];

function newQuote() {
  document.getElementById("quote").innerText =
    quotes[Math.floor(Math.random() * quotes.length)];
}

// ===== 5-STAR REDIRECT =====
function igniteFiveStar() {
  document.body.style.transition = "0.6s";
  document.body.style.filter = "brightness(1.4) blur(2px)";

  const sound = new Audio(
    "https://assets.mixkit.co/sfx/preview/mixkit-fast-car-engine-rev-1564.mp3"
  );
  sound.play();

  setTimeout(() => {
    window.location.href =
      "https://blinkit.com/prn/5-star-3d-chocolate-bar/prid/184504";
  }, 1200);
}


// ===== HELPERS =====
function getImageUrl(btn) {
  return btn.closest(".share-card").querySelector("img").src;
}

// ===== WEB SHARE (Mobile) =====
function shareNative(btn) {
  const img = getImageUrl(btn);

  if (navigator.share) {
    navigator.share({
      title: "POWER MODE",
      text: "Built, not gifted.",
      url: img
    });
  } else {
    alert("Sharing not supported on this device");
  }
}

// ===== WHATSAPP =====
function shareWhatsApp(btn) {
  const img = getImageUrl(btn);
  const text = encodeURIComponent("POWER MODE 🔥\n" + img);
  window.open(`https://wa.me/?text=${text}`, "_blank");
}

// ===== FACEBOOK =====
function shareFacebook(btn) {
  const img = getImageUrl(btn);
  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(img)}`,
    "_blank"
  );
}

window.addEventListener("load", () => {
  const music = document.getElementById("bgMusic");

  if (sessionStorage.getItem("fromMainClick")) {
    music.volume = 0.6;
    music.play().catch(() => {});
    sessionStorage.removeItem("fromMainClick");
  }
});
