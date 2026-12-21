// ===== Practical 4 - Calculator logic =====

// Get the page elements we need to work with
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

// Show a message in the result box (isError = true gives it a red style)
function showResult(text, isError) {
  resultBox.textContent = text;
  resultBox.classList.toggle("error", isError);
}

// Main function: runs when any operation button is clicked
function calculate(operation) {
  // Step 1: remove old error highlights
  num1Input.classList.remove("error");
  num2Input.classList.remove("error");

  // Step 2: make sure both boxes are filled in
  if (num1Input.value === "" || num2Input.value === "") {
    if (num1Input.value === "") num1Input.classList.add("error");
    if (num2Input.value === "") num2Input.classList.add("error");
    showResult("Please enter both numbers.", true);
    return;
  }

  // Step 3: convert the text from the inputs into real numbers
  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  let answer;
  let symbol;

  // Step 4: do the calculation
  if (operation === "add") {
    answer = a + b;
    symbol = "+";
  } else if (operation === "subtract") {
    answer = a - b;
    symbol = "-";
  } else if (operation === "multiply") {
    answer = a * b;
    symbol = "×";
  } else if (operation === "divide") {
    // Handle division by zero so we never show "Infinity"
    if (b === 0) {
      num2Input.classList.add("error");
      showResult("Error: you cannot divide by zero.", true);
      return;
    }
    answer = a / b;
    symbol = "÷";
  }

  // Step 5: round to avoid long decimals like 0.30000000000000004
  answer = Math.round(answer * 1e10) / 1e10;

  // Step 6: show the result on the page
  showResult(a + " " + symbol + " " + b + " = " + answer, false);
}

// Clear button: empty the inputs and reset the result
function clearAll() {
  num1Input.value = "";
  num2Input.value = "";
  num1Input.classList.remove("error");
  num2Input.classList.remove("error");
  showResult("Result will appear here", false);
  num1Input.focus();
}
