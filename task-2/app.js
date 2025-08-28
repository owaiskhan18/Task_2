var container = document.querySelector(".containers");
var themeButton = document.querySelector(".darkButton");

themeButton.onclick = function (event) {
  this.classList.toggle("darkButton_dark");
  container.classList.toggle("container_dark");
};

const resultInput = document.querySelector(".inputWrap__result");
const buttons = document.querySelectorAll(".button");

let currentInput = "";
let operator = "";
let previousInput = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.getAttribute("action");

    if (button.classList.contains("_number")) {
      handleNumber(button.textContent);
    } else if (action) {
      handleAction(action);
    }
  });
});

function handleNumber(number) {
  currentInput += number;
  updateDisplay(currentInput);
}

function handleAction(action) {
  switch (action) {
    case "clear":
      clear();
      break;
    case "negate":
      negate();
      break;
    case "percent":
      percent();
      break;
    case "divide":
    case "multiplication":
    case "minus":
    case "plus":
      setOperator(action);
      break;
    case "equality":
      calculate();
      break;
    case "point":
      addPoint();
      break;
  }
}

function updateDisplay(value) {
  resultInput.value = value;
}

function clear() {
  currentInput = "";
  previousInput = "";
  operator = "";
  updateDisplay("");
}

function negate() {
  if (currentInput) {
    currentInput = String(-parseFloat(currentInput));
    updateDisplay(currentInput);
  }
}

function percent() {
  if (currentInput) {
    currentInput = String(parseFloat(currentInput) / 100);
    updateDisplay(currentInput);
  }
}

function setOperator(op) {
  if (currentInput === "") return;
  if (previousInput) {
    calculate();
  }
  operator = op;
  previousInput = currentInput;
  currentInput = "";
}

function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (isNaN(prev) || isNaN(current)) return;

  switch (operator) {
    case "plus":
      result = prev + current;
      break;
    case "minus":
      result = prev - current;
      break;
    case "multiplication":
      result = prev * current;
      break;
    case "divide":
      result = prev / current;
      break;
    default:
      return;
  }

  currentInput = String(result);
  operator = "";
  previousInput = "";
  updateDisplay(currentInput);
}

function addPoint() {
  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay(currentInput);
  }
}
