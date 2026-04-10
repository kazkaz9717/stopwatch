let startTime;
let elapsedTime = 0;
let timerInterval = null;

// 要素取得
const timeDisplay = document.querySelector("#time");
const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");

// 時間フォーマット（0:0:0:0 表示）
function formatTime(ms) {
  let milliseconds = Math.floor((ms % 1000) / 100); // 0〜9
  let seconds = Math.floor(ms / 1000) % 60;
  let minutes = Math.floor(ms / (1000 * 60)) % 60;
  let hours = Math.floor(ms / (1000 * 60 * 60));

  return (
    hours + ":" +
    minutes + ":" +
    seconds + ":" +
    milliseconds
  );
}

// スタート
startBtn.addEventListener("click", () => {
  if (timerInterval) return;

  startTime = Date.now() - elapsedTime;

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    timeDisplay.textContent = formatTime(elapsedTime);
  }, 100); // ← 0.1秒単位でOK
});

// ストップ
stopBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

// リセット
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  timeDisplay.textContent = "0:0:0:0";
});