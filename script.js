// Get DOM elements
const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.number');
const opButtons = document.querySelectorAll('.op');
const equalsBtn = document.getElementById('equals');
const clearBtn = document.getElementById('clear');
const plusMinusBtn = document.getElementById('plus-minus');
const percentBtn = document.getElementById('percent');

let firstNumber = null;      // string or number
let operator = null;         // '+', '-', '*', '/'
let waitingForSecond = false;
let currentValue = '0';

// Utility to update display safely
function updateDisplay(val) {
  display.value = val;
}

// Handle number click
numberButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const digit = btn.innerText;

    // If we just pressed an operator, start a new second number
    if (waitingForSecond) {
      currentValue = (digit === '.') ? '0.' : digit;
      waitingForSecond = false;
    } else {
      if (digit === '.' && currentValue.includes('.')) {
        // ignore extra dot
        return;
      }
      currentValue = currentValue === '0' && digit !== '.' ? digit : currentValue + digit;
    }
    updateDisplay(currentValue);
  });
});

// Handle operator click
opButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const op = btn.dataset.op; // '/', '*', '-', '+'

    if (operator && !waitingForSecond) {
      // chain calculation: compute with firstNumber operator currentValue
      firstNumber = compute(firstNumber, operator, currentValue);
      updateDisplay(firstNumber);
    } else {
      firstNumber = currentValue;
    }

    operator = op;
    waitingForSecond = true;
  });
});

// Equals
equalsBtn.addEventListener('click', () => {
  if (operator == null || waitingForSecond) return;
  const result = compute(firstNumber, operator, currentValue);
  updateDisplay(result);
  // reset so user can continue calculations with result
  currentValue = String(result);
  firstNumber = null;
  operator = null;
  waitingForSecond = false;
});

// Clear
clearBtn.addEventListener('click', () => {
  firstNumber = null;
  operator = null;
  waitingForSecond = false;
  currentValue = '0';
  updateDisplay(currentValue);
});

// Plus/minus
plusMinusBtn.addEventListener('click', () => {
  currentValue = String(Number(currentValue) * -1);
  updateDisplay(currentValue);
});

// Percent (simple implementation)
percentBtn.addEventListener('click', () => {
  currentValue = String(Number(currentValue) / 100);
  updateDisplay(currentValue);
});

// Compute function (safe)
function compute(a, op, b) {
  a = Number(a);
  b = Number(b);
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') {
    if (b === 0) return 'Error';
    return a / b;
  }
  return b;
}

/* DIGITAL CLOCK */
const clockElem = document.getElementById('clock');

function pad(n) { return n < 10 ? '0' + n : n; }

function updateClock() {
  const now = new Date();
  const h = pad(now.getHours());
  const m = pad(now.getMinutes());
  const s = pad(now.getSeconds());
  clockElem.innerText = `${h}:${m}:${s}`;
}

// Start clock immediately and update every second
updateClock();
setInterval(updateClock, 1000);
