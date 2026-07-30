
const num=[11,23,32,41,55,67,78,89,90];
const even=num.filter((n)=>n%2==0);
const odd=num.filter((n)=>n%2!=0);

console.log("Even numbers are:",even);
console.log("Odd numbers are:",odd);
const square=even.map((i)=>i*i);
console.log(square);
const sum=square.reduce((n,s)=>n+s);
console.log(sum);