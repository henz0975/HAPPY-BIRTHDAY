const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const mysteryBtn = document.getElementById("mysteryBtn");
const wishBtn = document.getElementById("wishBtn");
const message = document.getElementById("message");
const viewer = document.getElementById("viewer");
const viewImg = document.getElementById("viewImg");
const closeViewer = document.getElementById("closeViewer");
const finalPopup = document.getElementById("finalPopup");
const closePopup = document.getElementById("closePopup");

/* MUSIC PLAY ONLY ON BUTTON CLICK */
musicToggle.onclick = () => {
  if(bgMusic.paused){
    bgMusic.play();
    musicToggle.innerText = "⏸ Pause Music";
  } else {
    bgMusic.pause();
    musicToggle.innerText = "🎵 Toggle Music";
  }
};

/* FULLSCREEN IMAGE VIEWER */
document.querySelectorAll(".photo").forEach(img => {
  img.onclick = () => {
    viewer.style.display = "flex";
    viewImg.src = img.src;
  };
});

closeViewer.onclick = () => {
  viewer.style.display = "none";
};

/* RANDOM BACKGROUND */
wishBtn.onclick = () => {

  const colors = [
    "linear-gradient(135deg,#ff758c,#ff7eb3)",
    "linear-gradient(135deg,#43cea2,#185a9d)",
    "linear-gradient(135deg,#ff9966,#ff5e62)",
    "linear-gradient(135deg,#7f00ff,#e100ff)",
    "linear-gradient(135deg,#f7971e,#ffd200)"
  ];

  const randomBg = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.background = randomBg;

  message.innerHTML = "✨ Surprise Background Changed!";
};

/* UNLOCK SECRET */
mysteryBtn.onclick = () => {
  let year = prompt("What year are you now? 😏");

  if(year){
    finalPopup.style.display = "flex";

    document.getElementById("secretMessage").innerHTML = `
      <span class="highlight">WOAH</span> 😳<br><br>
      You're <span class="highlight">OLD ENOUGH TO BE MINE</span> bitaw 🤭<br><br>
      <span class="highlight">JWK HAHAHA 😂🎉</span>
    `;
  }
};

/* CLOSE POPUP */
closePopup.onclick = () => {
  finalPopup.style.display = "none";
};