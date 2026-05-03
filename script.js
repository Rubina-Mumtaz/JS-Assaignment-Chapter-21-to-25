// String Method Chapter 20 to 25


// --- Q1: Positive Number Operations ---
var num = +prompt("Enter a positive floating point number:");
console.log("--- Positive Number ---");
console.log("Number: " + num);
console.log("Round: " + Math.round(num));
console.log("Floor: " + Math.floor(num));
console.log("Ceil: " + Math.ceil(num));

// --- Q2: Negative Number Operations ---
var negNum = +prompt("Enter a negative floating point number:");
console.log("--- Negative Number ---");
console.log("Number: " + negNum);
console.log("Round: " + Math.round(negNum));
console.log("Floor: " + Math.floor(negNum));
console.log("Ceil: " + Math.ceil(negNum));

// --- Q3: Absolute Value ---
var absNum = +prompt("Enter any number for Absolute value:");
console.log("Absolute value: " + Math.abs(absNum));

// --- Q4: Dice Simulator ---
var dice = Math.floor(Math.random() * 6) + 1;
console.log("Random Dice Value: " + dice);

// --- Q5: Coin Toss ---
var coin = Math.floor(Math.random() * 2) + 1;
var coinText = (coin === 2) ? "Heads" : "Tails";
console.log(coin + " Random Coin Value: " + coinText);

// --- Q6: Random 1-100 ---
var rand100 = Math.floor(Math.random() * 100) + 1;
console.log("Random number between 1 and 100: " + rand100);

// --- Q7: Current Date & Time ---
console.log("Current Date: " + new Date());

// --- Q8: Current Month (Name) ---
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonth = new Date().getMonth();
console.log("Current Month: " + months[currentMonth]);

// --- Q9: Current Day (First 3 Letters) ---
var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var currentDay = new Date().getDay();
console.log("Today is: " + days[currentDay]);

// --- Q10: It's Fun Day Check ---
if (currentDay === 0 || currentDay === 6) {
    console.log("It's Fun day");
} else {
    console.log("It's a working day");
}

// --- Q11: First 15 Days or Last Days ---
var date = new Date().getDate();
if (date < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}

// --- Q12: Minutes since 1970 ---
var now = new Date();
var millsSince1970 = now.getTime();
var minsSince1970 = millsSince1970 / (1000 * 60);
console.log("Current Date: " + now);
console.log("Elapsed milliseconds since Jan 1, 1970: " + millsSince1970);
console.log("Elapsed minutes since Jan 1, 1970: " + minsSince1970);

// --- Q13: AM or PM Check ---
var hours = new Date().getHours();
if (hours < 12) {
    console.log("It's AM");
} else {
    console.log("It's PM");
}