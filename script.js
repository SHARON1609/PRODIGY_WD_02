
let startTime = 0;
let elapsed = 0;
let timerInterval;

function updateDisplay(time) {
  let ms = time % 1000;
  let s = Math.floor(time / 1000) % 60;
  let m = Math.floor(time / (1000 * 60)) % 60;
  let h = Math.floor(time / (1000 * 60 * 60));

  document.getElementById("display").innerText =
    `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(ms).padStart(3,'0')}`;
}

function start() {
  if (!timerInterval) {
    startTime = Date.now() - elapsed;
    timerInterval = setInterval(() => {
      elapsed = Date.now() - startTime;
      updateDisplay(elapsed);
    }, 10);
  }
}

function pause() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function reset() {
  pause();
  elapsed = 0;
  updateDisplay(0);
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (timerInterval) {
    const li = document.createElement("li");
    li.textContent = document.getElementById("display").innerText;
    document.getElementById("laps").appendChild(li);
  }
}
