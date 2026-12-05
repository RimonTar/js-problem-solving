// 1. Personalized Greeting 

// const userName = prompt("Enter your name:");
// const age = Number(prompt("Enter your age:"));
// const currentYear = new Date().getFullYear();
// const birthYear = currentYear - age;
// console.log(`Hello ${userName}! You are ${age} years old and you were born around ${birthYear}`);

// ================================================================= //
// ================================================================= //

// 2. Currency Converter 

// const egp = Number(prompt("Enter the amount in EGP:"));
// const usd = egp / 47.22;
// const eur = egp / 54.35;
// const gbp = egp / 61.95;
// console.log(`${egp} EGP = $${usd.toFixed(2)} USD, €${eur.toFixed(2)} EUR, £${gbp.toFixed(2)} GBP`);

// ================================================================= //
// ================================================================= //

// 3. Even or Odd Checker

// const number = Number(prompt("Enter an integer:"));
// if (!Number.isInteger(number)) {
//   console.log("Please enter an integer.");
// } else if (number % 2 === 0) {
//   console.log(`${number} is an even number`);
// } else {
//   console.log(`${number} is an odd number`);
// }

// ================================================================= //
// ================================================================= //

// 4. Time of Day Greeting

// const hour = 14;

// if (hour < 12) {
//   console.log("Good morning!");
// } else if (hour < 18) {
//   console.log("Good afternoon!");
// } else {
//   console.log("Good evening!");
// }

// ================================================================= //
// ================================================================= //

// 5. Average Score Calculator

// const score1 = Number(prompt("Enter the first score:"));
// const score2 = Number(prompt("Enter the second score:"));
// const score3 = Number(prompt("Enter the third score:"));

// const average = (score1 + score2 + score3) / 3;
// let result = "Fail";

// if (average >= 50) {
//   result = "Pass";
// }

// console.log(`Average: ${average.toFixed(2)}, Status: ${result}`);

// ================================================================= //
// ================================================================= //

// 6. Simple Calculator

// const num1 = Number(prompt("Enter the first number:"));
// const num2 = Number(prompt("Enter the second number:"));
// const operator = prompt("Enter an operator (+, -, *, /):");

// switch (operator) {
//   case "+":
//     console.log(`${num1} + ${num2} = ${num1 + num2}`);
//     break;
//   case "-":
//     console.log(`${num1} - ${num2} = ${num1 - num2}`);
//     break;
//   case "*":
//     console.log(`${num1} * ${num2} = ${num1 * num2}`);
//     break;
//   case "/":
//     if (num2 === 0) {
//       console.log("Cannot divide by zero.");
//     } else {
//       console.log(`${num1} / ${num2} = ${num1 / num2}`);
//     }
//     break;
//   default:
//     console.log("Invalid operator.");
// }

// ================================================================= //
// ================================================================= //

// 7. Multiplication Table

// const number = Number(prompt("Enter a number:"));

// for (let i = 1; i <= 10; i++) {
//   console.log(`${number} x ${i} = ${number * i}`);
// }

// ================================================================= //
// ================================================================= //

// 8. Even Numbers Printer

// for (let number = 2; number <= 10; number += 2) {
//   console.log(number);
// }

// ================================================================= //
// ================================================================= //

// 9. Factorial Calculator

// let factorial = 1;

// for (let number = 5; number >= 1; number--) {
//   factorial *= number;
// }

// console.log(factorial); 

// ================================================================= //
// ================================================================= //

// 10. Smallest Integer Finder 

// let number = 1;

// while (number * number <= 50) {
//   number++;
// }

// console.log(number); 

// ================================================================= //
// ================================================================= //

// 11. Value Swapper

// let num1 = Number(prompt("Enter the first number:"));
// let num2 = Number(prompt("Enter the second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

// ================================================================= //
// ================================================================= //

// 12. Movie Access Checker 

// const age = Number(prompt("Enter your age:"));
// const answer = prompt("Do you have a ticket? (yes/no)");
// const hasTicket = (answer ?? "").trim().toLowerCase() === "yes";

// const canEnter = age >= 18 || hasTicket;

// console.log(`Access granted: ${canEnter}`);

// ================================================================= //
// ================================================================= //

// 13. Largest Number Finder

// const a = Number(prompt("Enter the first number:"));
// const b = Number(prompt("Enter the second number:"));
// const c = Number(prompt("Enter the third number:"));

// let largest = c;

// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   }
// }

// console.log(`Largest number is: ${largest}`);

// ================================================================= //
// ================================================================= //

// 14. Salary Calculator

// const hours = Number(prompt("Enter the hours worked:"));
// const rate = Number(prompt("Enter the hourly rate:"));

// let regularPay;
// let overtimePay = 0;

// if (hours <= 40) {
//   regularPay = hours * rate;
// } else {
//   regularPay = 40 * rate;
//   overtimePay = (hours - 40) * rate * 1.5;
// }

// const totalPay = regularPay + overtimePay;

// console.log(`Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${totalPay}`);

// ================================================================= //
// ================================================================= //

// 15. BMI Calculator

// const weight = Number(prompt("Enter your weight in kilograms:"));
// const height = Number(prompt("Enter your height in meters:"));

// if (weight > 0 && height > 0) {
//   const bmi = weight / (height * height);
//   let category;

//   if (bmi < 18.5) {
//     category = "Underweight";
//   } else if (bmi < 25) {
//     category = "Normal weight";
//   } else if (bmi < 30) {
//     category = "Overweight";
//   } else {
//     category = "Obese";
//   }

//   console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);
// } else {
//   console.log("Enter a positive weight and height.");
// }

// ================================================================= //
// ================================================================= //

// 16. Shopping Cart Total

// const subtotal = Number(prompt("Enter the purchase amount:"));

// const tax = subtotal * 0.10;
// let discount = 0;

// if (subtotal > 100) {
//   discount = subtotal * 0.05;
// }

// const total = subtotal + tax - discount;

// console.log(`Subtotal: $${subtotal.toFixed(2)}, Tax: $${tax.toFixed(2)}, Discount: $${discount.toFixed(2)}, Final: $${total.toFixed(2)}`);

// ================================================================= //
// ================================================================= //

// 17. ATM Simulator

// let balance = 500;
// const operation = prompt("Choose: 1 = Balance, 2 = Withdraw, 3 = Deposit");

// switch (operation) {
//   case "1":
//     console.log(`Your balance is: $${balance}`);
//     break;

//   case "2": {
//     const amount = Number(prompt("Enter the amount to withdraw:"));

//     if (!Number.isFinite(amount) || amount <= 0) {
//       console.log("Invalid amount.");
//     } else if (amount > balance) {
//       console.log("Insufficient balance.");
//     } else {
//       balance -= amount;
//       console.log(`Withdrew $${amount}. New balance: $${balance}`);
//     }
//     break;
//   }

//   case "3": {
//     const amount = Number(prompt("Enter the amount to deposit:"));

//     if (!Number.isFinite(amount) || amount <= 0) {
//       console.log("Invalid amount.");
//     } else {
//       balance += amount;
//       console.log(`Deposited $${amount}. New balance: $${balance}`);
//     }
//     break;
//   }

//   default:
//     console.log("Invalid operation.");
// }

// ================================================================= //
// ================================================================= //

// 18. FizzBuzz

// for (let number = 1; number <= 100; number++) {
//   if (number % 3 === 0 && number % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (number % 3 === 0) {
//     console.log("Fizz");
//   } else if (number % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(number);
//   }
// }

// ================================================================= //
// ================================================================= //

// 19. Star Pattern Printer

// const rows = Number(prompt("Enter the number of rows:"));

// for (let row = 1; row <= rows; row++) {
//   let line = "";

//   for (let star = 1; star <= row; star++) {
//     line += "*";
//   }

//   console.log(line);
// }

// ================================================================= //
// ================================================================= //

// 20. Sum of Digits Medium

const digits = prompt("Enter a non-negative integer:");

if (digits !== null && /^\d+$/.test(digits)) {
  let sum = 0;

  for (let i = 0; i < digits.length; i++) {
    sum += Number(digits[i]);
  }

  console.log(`Sum of digits: ${sum}`);
} else {
  console.log("Please enter digits from 0 to 9 only.");
}
