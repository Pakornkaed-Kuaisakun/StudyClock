const body = document.body;
const currentDate = document.getElementById('currentDate');
const currentTime = document.getElementById('currentTime');
const themeToggle = document.getElementById('themeToggle');
const tabs = document.querySelectorAll('.tab');
const views = {
  home: document.getElementById('homeView'),
  focus: document.getElementById('focusView'),
};

const minutesInput = document.getElementById('minutesInput');
const backgroundSelect = document.getElementById('backgroundSelect');
const countdownDisplay = document.getElementById('countdownDisplay');
const statusText = document.getElementById('statusText');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

let remainingSeconds = Number(minutesInput.value) * 60;
let timerId = null;

function pad(num) {
  return String(num).padStart(2, '0');
}

function formatCountdown(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${pad(minutes)}:${pad(secs)}`;
}

function renderCountdown() {
  countdownDisplay.textContent = formatCountdown(remainingSeconds);
}

function syncClock() {
  const now = new Date();
  currentDate.textContent = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  currentTime.textContent = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function setStatus(message) {
  statusText.textContent = message;
}

function startTimer() {
  if (timerId) return;
  if (remainingSeconds <= 0) {
    remainingSeconds = Number(minutesInput.value) * 60;
    renderCountdown();
  }

  setStatus('Focus session in progress...');
  timerId = setInterval(() => {
    remainingSeconds -= 1;
    renderCountdown();

    if (remainingSeconds <= 0) {
      stopTimer();
      setStatus('Session complete 🎉 Great work!');
      alert('Time is up! Great focus session.');
    }
  }, 1000);
}

function pauseTimer() {
  stopTimer();
  setStatus('Paused. Continue when you are ready.');
}

function resetTimer() {
  stopTimer();
  remainingSeconds = Number(minutesInput.value) * 60;
  renderCountdown();
  setStatus('Timer reset. Ready for your next session.');
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => item.classList.remove('active'));
    Object.values(views).forEach((view) => view.classList.remove('active'));

    tab.classList.add('active');
    views[tab.dataset.view].classList.add('active');
  });
});

themeToggle.addEventListener('click', () => {
  const nextTheme = body.dataset.theme === 'light' ? 'dark' : 'light';
  body.dataset.theme = nextTheme;
  themeToggle.textContent = nextTheme === 'light' ? '🌙 Dark' : '☀️ Light';
});

minutesInput.addEventListener('change', () => {
  const value = Number(minutesInput.value);
  const validMinutes = Number.isFinite(value) ? Math.min(Math.max(value, 1), 180) : 25;
  minutesInput.value = validMinutes;
  remainingSeconds = validMinutes * 60;
  renderCountdown();
  setStatus('Duration updated. Press Start when ready.');
});

backgroundSelect.addEventListener('change', () => {
  body.dataset.bg = backgroundSelect.value;
});

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

body.dataset.bg = backgroundSelect.value;
syncClock();
setInterval(syncClock, 1000);
renderCountdown();
