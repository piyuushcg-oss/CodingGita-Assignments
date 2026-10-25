// ## Part E] While Loop

// ### Q1. Print Numbers
// Write a `while` loop to print numbers from 1 to 10.

// **Answer**
// ```js
// let i=1
// while (i<=10) {
//     console.log(i);
//     i+=1
// }
// ```

// ### Q2. Sum of Natural Numbers
// Write a `while` loop to calculate the sum of the first 10 natural numbers.

// **Answer**
// ```js
// let i=1
// let sum=0
// while (i<=10) {
//     sum+=i
//     i+=1
// }
// console.log(sum)
// ```

// ### Q3. Multiplication Table
// Write a `while` loop to print the multiplication table of a given number from 1 to 10.

// **Example:**
// Input: 5

// Output:
// 5 x 1 = 5
// 5 x 2 = 10
// ...
// 5 x 10 = 50

// **Answer**
// ```js
// let i=1
// while(i<=10){
//     console.log(`5 x ${i} = ${5*i}`)
//     i+=1
// }
// ```

// ### Q4. Count the Digits
// Write a `while` loop to count the total number of digits in a given positive integer.

// **Example:**
// Input: 58372
// Output: 5

// **Answer**
// ```js
// let num = 58372;
// let count = 0;
// while(num!=0){
//     count += 1 
//     num = Math.floor(num/10)
// }
// console.log(count)
// ```

// ### Q5. Reverse a Number
// Write a `while` loop to reverse the digits of a given positive integer.

// **Example:**
// Input: 12345
// Output: 54321

// **Answer**
// ```js
// let num = 12345;
// let reverse = 0;
// while(num!=0){
//     let last_digit = num%10;
//     reverse = (reverse*10)+last_digit;
//     num = Math.floor(num/10)
// }
// console.log(reverse)
// ```

// ### Q6. Sum of Digits
// Write a `while` loop to calculate the sum of all digits of a given number.

// **Example:**
// Input: 4729
// Output: 22

// **Answer**
// ```js
// let num = 4729;
// let sum = 0;
// while(num!=0){
//     let digit=num%10
//     sum += digit
//     num = Math.floor(num/10)
// }
// console.log(sum)
// ```

// ### Q7. Print Numbers with Conditions
// Write a `while` loop to print all numbers between 1 and 100 that are divisible by both 3 and 5 but not by 7.

// **Answer**
// ```js
// let i=1;
// while(i<=100){
//     if(i%3==0 && i%5==0 && i%7!=0){
//         console.log(i)
//     }
//     i++
// }
// ```

// ### Q8. Calculate Factorial
// Write a `while` loop to calculate the factorial of a given non-negative integer.

// **Example:**
// Input: 5
// Output: 120

// **Answer**
// ```js
// let n=5;
// let product=1
// while(n>0){
//     product*=n
//     n--
// }
// console.log(product)
// ```

// ### Q9. Check a Palindrome Number
// Write a `while` loop to check whether a given number is a palindrome without converting it into a string.

// **Example:**
// Input: 121
// Output: Palindrome number

// **Answer**
// ```js
// let num = 121;
// let original = num; 
// let reversed = 0  
// while (num > 0) {
//   let digit = num % 10;               
//   reversed = reversed * 10 + digit;  
//   num = Math.floor(num / 10);         
// }
// if (original === reversed) {
//   console.log("Palindrome number");
// } 
// else{
//   console.log("Not a palindrome number");
// }
// ```

// ### Q10. Convert Decimal to Binary
// Write a `while` loop to convert a positive decimal integer into its binary representation without using built-in methods such as `toString(2)`.

// **Example:**
// Input: 13
// Output: 1101

// **Answer**
// ```js
// let num = 13;
// let binary = "";
// while (num != 0) {
//   let reminder = num % 2;
//   binary = reminder + binary;   
//   num = Math.floor(num / 2);
// }
// console.log(binary); 
// ```

// ---

// # Part F]: Do-While Loop

// ### Q1. Print Numbers in Reverse
// Write a `do-while` loop to print numbers from 10 down to 1.

// **Answer**
// ```js
// let i=10
// do{
//     console.log(i);
//     i--
// }
// while(i>0)
// ```

// ### Q2. Print Even Numbers
// Write a `do-while` loop to print all even numbers between 1 and 20.

// **Answer**
// ```js
// let i=1
// do{
//     if(i%2==0){
//         console.log(i)
//     }
//     i++
// }
// while(i<=20)
// ```

// ### Q3. Sum of Natural Numbers
// Write a `do-while` loop to calculate the sum of the first `n` natural numbers.

// **Example:**
// Input: 5
// Output: 15

// **Answer**
// ```js
// let n=5
// let i=1
// let sum=0
// do{
//     sum+=i
//     i++
// }
// while(i<=n)
// console.log(sum)
// ```

// ### Q4. Product of Digits
// Write a `do-while` loop to calculate the product of all digits of a given positive integer.

// **Example:**
// Input: 234
// Output: 24

// **Answer**
// ```js
// let num = 234;
// let product = 1;
// do{
//     let digit=num%10
//     product *= digit
//     num = Math.floor(num/10)
// }while(num!=0)
// console.log(product)
// ```

// ### Q5. Find the First Digit
// Write a `do-while` loop to find the leftmost digit of a given positive integer.

// **Example:**
// Input: 58372
// Output: 5

// **Answer**
// ```js
// let num = 58372;
// let left;
// do{
//     let digit=num%10
//     left=digit
//     num = Math.floor(num/10)
// }while(num!=0)
// console.log(left)
// ```

// ### Q6. Calculate a Power
// Write a `do-while` loop to calculate the power of a number without using `Math.pow()` or the exponentiation operator `**`.

// **Example:**
// Input: Base = 3, Exponent = 4
// Output: 81

// **Answer**
// ```js
// let base=3
// let exponent=4
// let i=1
// product=1
// do{
//     product*=base
//     i++
// }
// while(i<=exponent)
// console.log(product)
// ```

// ### Q7. Print Multiples with Conditions
// Write a `do-while` loop to print all numbers between 1 and 100 that are divisible by 4 but not by 8.

// **Answer**
// ```js
// let i=1
// let sum=0
// do{
//     if(i%4==0 && i%8!=0){
//         console.log(i)
//     }
//     i++
// }
// while(i<=100)
// ```

// ### Q8. Check a Palindrome Number
// Write a `do-while` loop to check whether a given positive integer is a palindrome without converting it into a string.

// **Example:**
// Input: 1221
// Output: Palindrome number

// **Answer**
// ```js
// let num = 121;
// let original = num;   
// let reversed = 0;
// do {
//   let digit = num % 10;               
//   reversed = reversed * 10 + digit;   
//   num = Math.floor(num / 10);         
// } 
// while (num > 0);
// if (original === reversed) {
//   console.log("Palindrome number");
// } 
// else {
//   console.log("Not a palindrome number");
// }
// ```

// ### Q9. Find the Greatest Common Divisor (GCD)
// Write a `do-while` loop to find the greatest common divisor of two positive integers.

// **Example:**
// Input: 48, 18
// Output: 6

// **Answer**
// ```js
// let a = 48;
// let b = 18;
// do {
//     let temp = b;
//     b = a % b;
//     a = temp;
// } while (b !== 0);
// console.log(a);
// ```

// ### Q10. Convert Decimal to Binary
// Write a `do-while` loop to convert a non-negative decimal integer into binary without using built-in conversion methods.

// **Example:**
// Input: 13
// Output: 1101

// **Answer**
// ```js
// let num = 13;
// let binary = "";

// do {
//   let reminder = num % 2;
//   binary = reminder + binary;   
//   num = Math.floor(num / 2);
// } 
// while (num != 0);

// console.log(binary);
// ```

// **Challenge:** Handle the input `0` correctly as well.