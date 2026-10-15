// // 3. Logical NOT !
// // Write a JavaScript program for each:

// // question-01

// // let isBanned = false;
// // let check = !isBanned;
// // console.log(check)



// // questiom-02

// // let isCompleted=false;
// // let pending = !isCompleted;
// // console.log(pending)


// // question-03

// // let isOn = true;
// // let light = !isOn;
// // console.log(light)



// // question-04

// // let isActive = false;
// // let access = ! isActive;
// // console.log(access)




// // question-05

// // let isReadOnly = false;
// // let canEdit = !isReadOnly;
// // console.log(canEdit)




// // question-06
// Part F: Logical NOT (!)
// Rule: ! converts a value to Boolean and reverses it.
// - !0 → true
// - !1 → false
// - !"" → true
// - !"Hello" → false
// Q1
// let a = 0;
// let b = 1;
// console.log(!a, !b);


// Output:
// true false


// Q2
// let x = "Hello";
// let y = "";
// console.log(!x, !y);


// Output:
// false true


// Q3
// let val = 5;
// let result = !val;
// console.log(result);


// Output:
// false


// Q4
// let a = 10;
// let b = 20;
// let result = !(a && b);
// console.log(result);


// Output:
// false


// Explanation: a && b returns 20, which is truthy. !20 becomes false.
// Q5
// let x = 0;
// let y = 1;
// let result = !(x || y);
// console.log(result);


// Output:
// false


// Explanation: 0 || 1 returns 1; !1 becomes false.

// Part G: typeof Operator
// Part A: Write the code
// Q1–Q5
// let name = "Rahul";
// console.log(typeof name);

// let age = 25;
// console.log(typeof age);

// let isStudent = true;
// console.log(typeof isStudent);

// let city;
// console.log(typeof city);

// console.log(typeof null);


// Output:
// string
// number
// boolean
// undefined
// object


// Remember: typeof null returns "object" because of a historical JavaScript quirk.
// Part B: Predict the output
// Q1
// console.log(typeof 42);
// console.log(typeof "Hello");
// console.log(typeof true);
// console.log(typeof undefined);


// Output:
// number
// string
// boolean
// undefined


// Q2
// console.log(typeof null);
// console.log(typeof {});
// console.log(typeof []);


// Output:
// object
// object
// object


// Both arrays and ordinary objects return "object" with typeof.
// Q3
// console.log(typeof NaN);
// console.log(typeof Infinity);
// console.log(typeof function(){});


// Output:
// number
// number
// function


// Even though NaN means “Not a Number,” JavaScript classifies it as a number type.
// Q4
// let price = 99.99;
// let message = "Welcome";
// let isActive = false;

// console.log("Price:", typeof price);
// console.log("Message:", typeof message);
// console.log("Active:", typeof isActive);


// Output:
// Price: number
// Message: string
// Active: boolean


// Q5
// let value = null;
// console.log(typeof value);
// console.log(typeof value === "object");


// Output:
// object
// true


// Part C: Advanced typeof
// Q1
// console.log(typeof typeof 100);
// console.log(typeof typeof "Hi");
// console.log(typeof typeof true);


// Output:
// string
// string
// string


// Explanation: typeof 100 returns "number". That result is itself a string, so typeof applied again returns "string".
// Q2
// let a = 10;
// let b = "10";
// console.log(typeof a === typeof b);
// console.log(typeof a == typeof b);


// Output:
// false
// false


// Explanation: typeof a is "number" and typeof b is "string". The type strings are different.
// Q3
// console.log(typeof null === "object");
// console.log(typeof [] === "object");
// console.log(typeof {} === "object");


// Output:
// true
// true
// true


// Q4
// let x;
// console.log(typeof x);

// x = null;
// console.log(typeof x);

// x = 0;
// console.log(typeof x);


// Output:
// undefined
// object
// number


// Q5
// console.log(typeof NaN === "number");
// console.log(typeof Infinity === "number");
// console.log(typeof (1 / 0));


// Output:
// true
// true
// number


// Explanation: 1 / 0 evaluates to Infinity, which has type "number".

// Part H: Type Coercion
// Type coercion means JavaScript automatically or explicitly converts one data type into another.
// Part A: Write the code
// Q1: Convert "25" to a number and add 10
// let num = Number("25");
// console.log(num + 10);


// Output:
// 35


// Q2: Convert a number to a string
// let amount = String(100);
// console.log(amount + " rupees");


// Output:
// 100 rupees


// Q3: Convert 0 to Boolean
// console.log(Boolean(0));


// Output:
// false


// Q4: Convert "Hello" to Boolean
// console.log(Boolean("Hello"));


// Output:
// true


// Q5: Use unary +
// console.log(+"50" * 2);


// Output:
// 100


// Unary + converts the numeric string "50" into the number 50.
// Part B: Predict the output
// Q1
// console.log("10" - 5);
// console.log("10" + 5);
// console.log("10" * 2);
// console.log("10" / 2);


// Output:
// 5
// 105
// 20
// 5


// Important: + can concatenate strings, while -, * and / generally convert numeric strings to numbers.
// Q2
// console.log("5" - "2");
// console.log("5" + "2");
// console.log("5" * "2");
// console.log("5" / "2");


// Output:
// 3
// 52
// 10
// 2.5


// Q3
// console.log(Number("123"));
// console.log(Number("123abc"));
// console.log(Number(true));
// console.log(Number(false));
// console.log(Number(null));
// console.log(Number(undefined));


// Output:
// 123
// NaN
// 1
// 0
// 0
// NaN


// Q4
// console.log(Boolean(0));
// console.log(Boolean(""));
// console.log(Boolean("0"));
// console.log(Boolean([]));
// console.log(Boolean({}));
// console.log(Boolean(null));


// Output:
// false
// false
// true
// true
// true
// false


// Remember: "0" is a non-empty string, so it is truthy. Empty arrays and empty objects are also truthy in JavaScript.
// Q5
// console.log(String(100));
// console.log(String(true));
// console.log(String(null));
// console.log(String(undefined));
// console.log(100 + "");


// Output:
// 100
// true
// null
// undefined
// 100


// The last output looks like a number, but 100 + "" produces the string "100".
// Part C: Advanced type coercion
// Q1
// console.log("5" + 3 + 2);
// console.log(5 + 3 + "2");
// console.log("5" - 3 + 2);
// console.log(5 - "3" + "2");


// Output:
// 532
// 82
// 4
// 22


// Explanation:
// - "5" + 3 + 2 → "53" + 2 → "532"
// - 5 + 3 + "2" → 8 + "2" → "82"
// - "5" - 3 + 2 → 5 - 3 + 2 → 4
// - 5 - "3" + "2" → 2 + "2" → "22"
// JavaScript evaluates these expressions from left to right.
// Q2
// console.log(true + true);
// console.log(true + false);
// console.log(true + "false");
// console.log(false + "true");


// Output:
// 2
// 1
// truefalse
// falsetrue


// Explanation: In numeric operations, true becomes 1 and false becomes 0. With string concatenation, they become "true" and "false".
// Q3
// console.log(null + 5);
// console.log(undefined + 5);
// console.log(null + "5");
// console.log(undefined + "5");


// Output:
// 5
// NaN
// null5
// undefined5


// Q4
// console.log([] + []);
// console.log([] + {});
// console.log({} + []);
// console.log({} + {});


// Output in a normal JavaScript expression context:
// [empty line]
// [object Object]
// [object Object]
// [object Object][object Object]


// Explanation:
// - [ ] converts to "".
// - {} converts to "[object Object]" when used as an object expression in these operations.
// - [ ] + [] becomes "" + "", resulting in an empty string.
// Important: In a browser console, a standalone {} at the beginning of a statement can be parsed as a block rather than an object expression. That can make {} + [] behave differently. The output above assumes expression context.
// Q5
// let a = "10";
// let b = 5;
// let c = a + b;
// let d = a - b;
// let e = +a + b;

// console.log(c, typeof c);
// console.log(d, typeof d);
// console.log(e, typeof e);


// Output:
// 105 string
// 5 number
// 15 number


// Q6: Double NOT (!!)
// console.log(!!"Hello");
// console.log(!!"");
// console.log(!!0);
// console.log(!!1);
// console.log(!!null);
// console.log(!!undefined);


// Output: