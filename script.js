// ================= HUJAN =================
const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let drops = Array.from({ length: 120 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  l: Math.random() * 15,
  s: Math.random() * 3 + 2
}));

function rain() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(255,255,255,0.15)";
  ctx.lineWidth = 1;

  drops.forEach(d => {
    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(d.x, d.y + d.l);
    ctx.stroke();

    d.y += d.s;
    if (d.y > canvas.height) d.y = 0;
  });

  requestAnimationFrame(rain);
}
rain();

// ================= PASSWORD =================
const PASSWORD = "06-06-03";
let attempts = 0;

const lock = document.getElementById("lock");
const passInput = document.getElementById("pass");
const unlockBtn = document.getElementById("unlockBtn");
const error = document.getElementById("error");
const lockText = document.getElementById("lockText");
const audio = document.getElementById("audio");

// tombol masuk
unlockBtn.addEventListener("click", () => {
  if (passInput.value === PASSWORD) {
    localStorage.setItem("unlocked", "true");

    lockText.innerText = "selamat datang kembali";
    error.innerText = "";

    setTimeout(() => {
      lock.classList.add("fade-out");
      audio.muted = false;
      audio.play().catch(() => {});
    }, 800);

    setTimeout(() => {
      lock.style.display = "none";
      const secret = document.getElementById("secret");
if (secret) {
  setTimeout(() => {
    secret.classList.add("show");
  }, 1500);
}

    }, 2200);

  } else {
    attempts++;
    error.innerText = "bukan kamu yang ditunggu";

    if (attempts >= 3) {
      lock.classList.add("darker");
      error.innerText = "lebih baik berhenti sampai di sini";
    }
  }
});

// ================= MUSIK MANUAL =================
const musicBtn = document.getElementById("music");
let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    audio.muted = false;
    audio.play().catch(() => {});
    musicBtn.innerText = "⏸ hentikan";
  } else {
    audio.pause();
    musicBtn.innerText = "▶ dengar lagu";
  }
  playing = !playing;
});
