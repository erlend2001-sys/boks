const dieButton = document.getElementById("dieButton");
const lossMessage = document.getElementById("lossMessage");
const pips = Array.from(document.querySelectorAll(".pip"));

const pipMap = {
  1: [1],
  2: [2, 7],
  3: [2, 1, 7],
  4: [2, 3, 6, 7],
  5: [2, 3, 1, 6, 7],
  6: [2, 3, 4, 5, 6, 7],
};

const showPips = (value) => {
  const visible = new Set(pipMap[value]);
  pips.forEach((pip) => {
    const index = Number(pip.dataset.pip);
    pip.classList.toggle("is-visible", visible.has(index));
  });
};

const rollDie = () => {
  if (lossMessage.hidden === false) {
    return;
  }

  const lostRoll = Math.random() < 0.01;
  if (lostRoll) {
    dieButton.style.visibility = "hidden";
    lossMessage.hidden = false;
    return;
  }

  const value = Math.floor(Math.random() * 6) + 1;
  showPips(value);
};

showPips(6);

if (dieButton) {
  dieButton.addEventListener("click", rollDie);
}
