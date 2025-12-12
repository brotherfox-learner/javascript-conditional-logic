//Exercise 3
// Ternary Operator
let lightBulbStatus = "Off";

//Start coding here
let bulbStatus = lightBulbStatus.toLowerCase();

let message =
  bulbStatus === "on"
    ? "Light bulb is On."
    : bulbStatus === "off"
    ? "Light bulb is Off."
    : "Please choose the correct input (On/Off)";

console.log(message);
