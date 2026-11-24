// A] if Statement
// Q1. Check if a number is divisible by 5
// let num = 25;

// if (num % 5 === 0) {
//     console.log("Divisible by 5");
// }


// Q2. Check if a person is a senior citizen
// let age = 65;

// if (age >= 60) {
//     console.log("Senior Citizen");
// }


// Q3. Check if a number is greater than 100
// let num = 150;

// if (num > 100) {
//     console.log("Big Number");
// }


// Q4. Check if the temperature is less than 10
// let temperature = 5;

// if (temperature < 10) {
//     console.log("Very Cold");
// }


// Q5. Check if a student scored full marks
// let marks = 100;

// if (marks === 100) {
//     console.log("Perfect Score");
// }


// Q6. Check if a number is negative
// let num = -10;

// if (num < 0) {
//     console.log("Negative Number");
// }


// Q7. Check if the string is empty
// let input = "";

// if (input === "") {
//     console.log("No input provided");
// }


// Q8. Check if a year is a century year
// let year = 2000;

// if (year % 100 === 0) {
//     console.log("Century Year");
// }


// Q9. Check if a number is positive and even
// let num = 8;

// if (num > 0 && num % 2 === 0) {
//     console.log("Positive Even Number");
// }


// Explanation: && means AND. Both conditions must be true.
// Q10. Check if marks are valid
// let marks = 75;

// if (marks >= 35 && marks <= 100) {
//     console.log("Valid Marks");
// }


// Explanation: Marks must be at least 35 and at most 100.

// B] if...else Statement
// Q1. Check whether a number is even or odd
// let num = 7;

// if (num % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }


// Q2. Check voting eligibility
// let age = 20;

// if (age >= 18) {
//     console.log("Eligible");
// } else {
//     console.log("Not Eligible");
// }


// Q3. Check whether a number is positive or negative
// let num = -5;

// if (num >= 0) {
//     console.log("Positive");
// } else {
//     console.log("Negative");
// }


// Note: This example treats zero as positive. Q10 below handles zero separately.
// Q4. Check whether a student passed or failed
// let marks = 40;

// if (marks >= 35) {
//     console.log("Passed");
// } else {
//     console.log("Failed");
// }


// Q5. Check whether a character is uppercase
// let ch = "A";

// if (ch >= "A" && ch <= "Z") {
//     console.log("Uppercase Letter");
// } else {
//     console.log("Not an Uppercase Letter");
// }


// Explanation: Uppercase English letters range from "A" to "Z".
// Q6. Check if a number is divisible by 3
// let num = 12;

// if (num % 3 === 0) {
//     console.log("Divisible by 3");
// } else {
//     console.log("Not Divisible by 3");
// }


// Q7. Check the password
// let password = "admin123";

// if (password === "admin123") {
//     console.log("Login Successful");
// } else {
//     console.log("Incorrect Password");
// }


// Q8. Check whether a year is a leap year
// let year = 2024;

// if (year % 4 === 0) {
//     console.log("Leap Year");
// } else {
//     console.log("Not a Leap Year");
// }


// This uses the assignment's basic rule: divisible by 4. The full Gregorian calendar rule also checks divisibility by 100 and 400.
// Q9. Find the greater of two numbers
// let a = 25;
// let b = 40;

// if (a > b) {
//     console.log(a + " is greater");
// } else {
//     console.log(b + " is greater or equal");
// }


// This version assumes the numbers are different if you want to identify the greater number. If they are equal, it prints the second number as greater or equal.
// Q10. Check whether a number is positive, negative, or zero
// let num = 0;

// if (num > 0) {
//     console.log("Positive");
// } else {
//     if (num < 0) {
//         console.log("Negative");
//     } else {
//         console.log("Zero");
//     }o
// }


// Explanation: This uses a nested if...else:
// - If the number is greater than 0, it is positive.
// - Otherwise, if it is less than 0, it is negative.
// - If neither condition is true, it is zero.