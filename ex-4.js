//Exercise 4
// Switch Statement
let lightBulbStatus = "On";

//Start coding here
switch (lightBulbStatus.toLocaleLowerCase()) {
  case "on":
    console.log("Light bulb is On.");
    break;
  case "off":
    console.log("Light bulb is Off.");
    break;
  case "broken":
    console.log("Light bulb is Broken.");
    break;
  default:
    console.log("Please choose the correct input (On/Off/Broken)");
    break;
}
