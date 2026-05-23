// CALCULATOR 

// Get the display element
const display = document.getElementById('display');


// Function to append a number or operator to the display
function appendToDisplay(input) {
    display.value += input;
}

// Function to clear the displayfunction clearDisplay() {
    function clearDisplay() {
    display.value = "";
    }

// Function to calculate the result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "𝓔𝓻𝓻𝓸𝓻";
    }
}

//delete last character
const deleteBtn = document.getElementById("deleteBtn");

function deleteLastCharacter() {
    display.value = display.value.slice(0, -1);
}
