//Exercise 4
// Switch Statement
let lightBulbStatus = "On";
let lightStatus;

//Start coding here
switch (lightBulbStatus){
    case "On":
    lightStatus = "Light bulb is On.";
    break;
    case "Off":
    lightStatus = "Light bulb is Off.";
    break;
    case "Broken":
    lightStatus = "Light bulb is Broken.";
    break;
    default:
    lightStatus = "Please choose the correct input (On/Off/Broken)";
}

console.log(lightStatus);