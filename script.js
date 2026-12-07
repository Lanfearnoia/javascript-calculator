const display = document.getElementById("display");
let currentInput = "0";       
let firstOperand = null;      
let operator = null;          
let waitingForSecond = true;  


function updateDisplay() {
  display.textContent = currentInput;
}

function calculate(a, b, op) {
  if (op === "+") {
    return a + b;
  } else if (op === "−") {
    return a - b;
  } else if (op === "×") {
    return a * b;
  } else if (op === "÷") {
    if (b === 0) {
      return "Error"; 
    }
    return a / b;
  }
  return b;
}

function formatResult(value) {
  if (value === "Error") return "Error";
  
  return String(parseFloat(value.toFixed(10)));
}

function resetAll() {
  currentInput = "0";
  firstOperand = null;
  operator = null;
  waitingForSecond = true;
}

function inputNumber(digit) {
  if (currentInput === "Error") {
    resetAll();
  }
  if (waitingForSecond) {
    currentInput = digit;
    waitingForSecond = false;
  } else if (currentInput === "0") {
    currentInput = digit;       
  } else {
    currentInput = currentInput + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (currentInput === "Error") {
    resetAll();
  }
  if (waitingForSecond) {
    currentInput = "0.";
    waitingForSecond = false;
  } else if (!currentInput.includes(".")) {
    currentInput = currentInput + ".";
  }
  updateDisplay();
}

function inputOperator(op) {
  if (currentInput === "Error") return;

  if (operator !== null && waitingForSecond) {
    operator = op; 
    return;
  }

  if (operator !== null) {
    
    const result = calculate(firstOperand, parseFloat(currentInput), operator);
    currentInput = formatResult(result);
    if (currentInput === "Error") {
      updateDisplay();
      resetAll();
      currentInput = "Error";
      return;
    }
    firstOperand = parseFloat(currentInput);
    updateDisplay();
  } else {
    firstOperand = parseFloat(currentInput);
  }

  operator = op;
  waitingForSecond = true;
}

function pressEquals() {
  if (operator === null || waitingForSecond) return;

  const result = calculate(firstOperand, parseFloat(currentInput), operator);
  currentInput = formatResult(result);
  updateDisplay();

  firstOperand = null;
  operator = null;
  waitingForSecond = true; 
}

function clearDisplay() {
  resetAll();
  updateDisplay();
}


document.querySelectorAll(".number").forEach(function (btn) {
  btn.addEventListener("click", function () {
    inputNumber(btn.textContent);
  });
});

document.querySelectorAll(".operator").forEach(function (btn) {
  btn.addEventListener("click", function () {
    inputOperator(btn.textContent);
  });
});

document.querySelector(".decimal").addEventListener("click", inputDecimal);
document.querySelector(".equals").addEventListener("click", pressEquals);
document.querySelector(".clear").addEventListener("click", clearDisplay);


const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  try {
    localStorage.setItem("calculator-theme", theme);
  } catch (e) {  }
}

themeToggle.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});


let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("calculator-theme") || "light";
} catch (e) { /* ignore */ }
setTheme(savedTheme);

updateDisplay();