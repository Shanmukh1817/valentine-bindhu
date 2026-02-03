 const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const music = document.getElementById("bgMusic");

let heartInterval;

yesBtn.onclick = () => {
  // SHOW BACKGROUND IMAGE AFTER YES
  document.body.classList.add("bg-yes");

  // PLAY MUSIC
  music.currentTime = 0;
  music.play().catch(() => {});

  message.innerHTML =
    "💖🥰 Bindhu!!<br>You just made my heart smile…<br>This Valentine feels special because of you 💕✨";

  heartInterval = setInterval(createHeart, 300);

  setTimeout(() => {
    clearInterval(heartInterval);
    showThankYou();
  }, 8000);
};

noBtn.onmouseover = moveButton;
noBtn.ontouchstart = moveButton;

function moveButton() {
  const x = Math.random() * 120 - 60;
  const y = Math.random() * 120 - 60;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

function showThankYou() {
  document.querySelector(".card").innerHTML = `
    <h1>Thank You, Bindhu 💌</h1>
    <p>
      😂 It was just a joke!<br><br>
      I’m truly grateful for the change this friendship brought into my life.<br><br>
      In moments when everything felt heavy and uncertain,<br>
      your presence kept me motivated ❤️
    </p>
  `;
}
