// TODO: Create a function that validates user input
let enterDividend;
document.getElementById("mysubmit").onclick = function () {
  try {
    const dividendInput = document.getElementById("dividendInput").value.trim();
    const divisorInput = document.getElementById("divisorInput").value.trim();

    if (dividendInput === "" || divisorInput === "") {
      throw new Error("Both values are required.");
    }

    const dividend = Number(dividendInput);
    const divisor = Number(divisorInput);

    if (!Number.isFinite(dividend) || !Number.isFinite(divisor)) {
      throw new Error("Values must be valid numbers.");
    }
    if (divisor === 0) {
      throw new Error("You can't divide by zero!");
    }

    const result = dividend / divisor;
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
};

// TODO: Create a function that demonstrates multiple error types
function demonstrateMultipleErrors() {
  try {
    null.toString();
  } catch (error) {
    console.error(error.name + ": " + error.message);
  }

  try {
    JSON.parse("{");
  } catch (error) {
    console.error(error.name + ": " + error.message);
  }
}

// TODO: Create a collection of helper functions for string manipulation
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function reverseString(text) {
  return text.split("").reverse().join("");
}

function countWords(text) {
  return text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
}

// TODO: Create helper functions for array operations
function sumArray(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

function findLargest(numbers) {
  return Math.max(...numbers);
}

function removeDuplicates(items) {
  return [...new Set(items)];
}
