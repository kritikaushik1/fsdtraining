import { sum, add } from "./demo3.js";

const num = [11, 23, 32, 41, 55, 67, 78, 89, 90];

const even = num.filter((n) => n % 2 === 0);
const odd = num.filter((n) => n % 2 !== 0);

const sumEven = sum(...even);
const sumOdd = add(...odd);

console.log("Even numbers:", even);
console.log("Odd numbers:", odd);
console.log("Sum of even numbers:", sumEven);
console.log("Sum of odd numbers:", sumOdd);