// let resultdisplay = document.querySelector(".result p");
// let buttons = document.querySelectorAll("button");
// let currentInput = "0";
// let firstInput = "";
// let operator = "";

// const updateDisplay = () =>{
//     resultdisplay.textContent = currentInput;
// };

// buttons.forEach(button => {
//     button.addeventlistner('click' , () => {
//         const value = button.textContent;


//     if(value=="AC"){
//     currentInput = "0";
//     firstInput = "";
//     operator = "";
//     updateDisplay();
//     }
//     else if(value == "del"){
//     currentInput = currentInput.slice(0,-1)
//      if(currentInput=="")currentInput = "0";
//     updateDisplay();

//     }
//     else if( value == "="){
//      if (firstInput && operator && currentInput){
//         currentInput = string(eval(firstInput + operator + currentInput));
//         operator = "";
//         firstInput = currentInput;
//         updateDisplay();
//     }

//     }
//     else if(['+','-','*','/'].includes(value)){
//     if ( firstInput === ""){
//         firstInput = currentInput;
//         operator = value;
//         currentInput = "0"
//     }
//     else{
//         currentInput = string(eval(firstInput+ operator + currentInput));
//         operator =value;
//         firstInput = currentInput;
//         updateDisplay();
//     }
//     }
//     else if( value == "." && !currentInput.includes(".")){
//     currentInput += firstInput;
//     updateDisplay();
//     }

//     else if(!NaN(value)){
//     if (currentInput == "0"){
//         currentInput = value;
//     }
//     else{
//         currentInput += value;
//         updateDisplay();
//     }
//     }
//    });
// });

let resultdisplay = document.querySelector(".result p");
let buttons = document.querySelectorAll("button");
let currentInput = "0";   // Holds the current input (the number you're typing)
let firstInput = "";      // Holds the first operand for the operation
let operator = "";        // Holds the current operator

// Function to update the display
const updateDisplay = () => {
    if (operator && firstInput) {
        // If there is an operator and firstInput is not empty, display the full expression
        resultdisplay.textContent = `${firstInput} ${operator} ${currentInput}`;
    } else {
        // If no operator, just show the current input
        resultdisplay.textContent = currentInput;
    }
};

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        // AC button: Reset everything
        if (value === "AC") {
            currentInput = "0";
            firstInput = "";
            operator = "";
            updateDisplay();
        }
        // Del button: Remove last digit
        else if (value === "del") {
            currentInput = currentInput.slice(0, -1);  // Remove last character
            if (currentInput === "") currentInput = "0"; // Reset to 0 if input is empty
            updateDisplay();
        }
        // Equals button: Perform the calculation
        else if (value === "=") {
            if (firstInput && operator && currentInput) {
                // Perform the calculation using the operator
                currentInput = String(eval(firstInput + operator + currentInput));
                operator = "";
                firstInput = currentInput;  // Store the result in firstInput for further calculations
                updateDisplay();
            }
        }
        // Operators +, -, *, /
        else if (['+', '-', '*', '/'].includes(value)) {
            if (firstInput === "") {
                // If it's the first operator, just store the current input as firstInput
                firstInput = currentInput;
                operator = value;
                currentInput = "0";  // Reset currentInput to 0 for the next number
            } else {
                // If firstInput already has a value, calculate the result and apply the new operator
                currentInput = String(eval(firstInput + operator + currentInput));
                firstInput = currentInput;  // Update firstInput with the result of the previous operation
                operator = value;  // Update the operator
                updateDisplay();
            }
        }
        // Number buttons or decimal point
        else if (value === "." && !currentInput.includes(".")) {
            // Only add a decimal point if it doesn't already exist in currentInput
            currentInput += value;
            updateDisplay();
        }
        else if (!isNaN(value)) {
            // If it's a number, append it to current input
            if (currentInput === "0") {
                currentInput = value; // Replace 0 with the clicked number
            } else {
                currentInput += value; // Append number to the existing input
            }
            updateDisplay();
        }
    });
});
