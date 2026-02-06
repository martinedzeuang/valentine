// ✅ Mets ici le vrai code secret au format yyyymmdd (ex: 20240214)
const SECRET_CODE = "20211016"; // <-- remplace par la vraie date

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");


const secretInput = document.getElementById("secretInput");
const checkBtn = document.getElementById("checkBtn");
const error = document.getElementById("error");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const hoverEmoji = document.getElementById("hoverEmoji");
const resultEmoji = document.getElementById("resultEmoji");

const hearts = document.getElementById("hearts");
let heartsInterval = null;

// --- Step 1: check secret
function goToStep2() {
  step1.classList.remove("active");
  step2.classList.add("active");
}

function validate() {
  const value = (secretInput.value || "").trim();
  if (value === SECRET_CODE) {
    error.textContent = "";
    goToStep2();
  } else {
    error.textContent = "Hmm… pas le bon code 😏 Réessaie.";
  }
}

checkBtn.addEventListener("click", validate);
secretInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") validate();
});

// --- Step 2: make "Non" impossible
function moveNoButton() {
  const parent = noBtn.parentElement;
  const parentRect = parent.getBoundingClientRect();

  // zone de déplacement (dans la boîte des boutons)
  const padding = 6;
  const maxX = parentRect.width - noBtn.offsetWidth - padding;
  const maxY = 80; // un petit peu vertical (sinon ça sort)

  const x = Math.max(padding, Math.floor(Math.random() * maxX));
  const y = Math.max(0, Math.floor(Math.random() * maxY));

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", (e) => {
  // au cas où il arrive à cliquer
  e.preventDefault();
  moveNoButton();
});

// --- Hover on "Oui" shows "clique dessus stp"
yesBtn.addEventListener("mouseenter", () => {
  hoverEmoji.classList.remove("hidden");
});
yesBtn.addEventListener("mouseleave", () => {
  hoverEmoji.classList.add("hidden");
});


// yesBtn.addEventListener("click", () => {
//   // passer de la fenêtre 2 à la fenêtre 3
//   step2.classList.remove("active");
//   step3.classList.add("active");
// });

function startHearts() {
  if (!hearts) return;
  if (heartsInterval) return; // évite de relancer 2 fois

  heartsInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = ["💗","💖","💕","💘","❤️"][Math.floor(Math.random() * 5)];

    // position horizontale aléatoire
    heart.style.left = Math.floor(Math.random() * 100) + "%";

    // taille et vitesse aléatoires
    const size = 16 + Math.floor(Math.random() * 18); // 16-34
    heart.style.fontSize = size + "px";

    const duration = 2.5 + Math.random() * 2.5; // 2.5s à 5s
    heart.style.animationDuration = duration + "s";

    hearts.appendChild(heart);

    // supprime après animation
    setTimeout(() => heart.remove(), duration * 1000);
  }, 180);
}

function stopHearts() {
  if (!heartsInterval) return;
  clearInterval(heartsInterval);
  heartsInterval = null;
  if (hearts) hearts.innerHTML = "";
}

yesBtn.addEventListener("click", () => {
  step2.classList.remove("active");
  step3.classList.add("active");

  startHearts(); // ✅ démarre les cœurs uniquement ici
});
