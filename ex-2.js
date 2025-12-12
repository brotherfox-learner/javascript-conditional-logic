//Exercise 2
let lightBulbStatus = "Broken";

// Start coding here.
if(lightBulbStatus.toLowerCase() === 'on'){
    console.log('Light bulb is On.')
} else if (lightBulbStatus.toLowerCase() === 'off'){
    console.log('Light bulb is Off.')
} else if(lightBulbStatus.toLowerCase() === 'broken'){
    console.log("Light bulb is Broken.")
} else {
    console.log("Please choose the correct input (On/Off/Broken)")
}