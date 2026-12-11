const soundPads = document.querySelectorAll(".drum-pad");
const displayBar = document.getElementById("display");

soundPads.forEach((pad) => {
  pad.addEventListener("click", (e) => {
    const button = pad.querySelector("audio");
    playSound(button.id);
    const padName = pad.id;
    displayBar.textContent = padName;
  });
});

document.addEventListener("keydown", (e) => {
  playSound(e.key);
});

function playSound(key) {
  const padAudio = document.getElementById(key.toUpperCase());

  if (padAudio) {
    padAudio.play();
  }
}
