const soundPads = document.querySelectorAll(".drum-pad");
const displayBar = document.getElementById("display");

soundPads.forEach((pad) => {
  pad.addEventListener("click", (e) => {
    const button = pad.querySelector("audio");
    playSound(button.id);
  });
});

document.addEventListener("keydown", (e) => {
  playSound(e.key);
  displayBar.textContent = padName;
});

function playSound(key) {
  const padAudio = document.getElementById(key.toUpperCase());

  if (padAudio) {
    padAudio.play();
    displayBar.textContent = padAudio.parentElement.id;
  }
}
