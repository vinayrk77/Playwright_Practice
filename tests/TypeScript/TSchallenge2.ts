
//Write a program to calculate the sum of the first 10 natural numbers using a while loop. 
let sum = 0;
let i = 1;
while(i <=10)
{
    sum = sum + i;
    i = i + 1;
}
console.log('Sum of first 10 naturl numbers:', sum);

//Write a program to calculate the factorial of a given number using a while loop

let num: number = 10;
let fact: number = 1;
let j: number = num;
while(j > 1){
    fact = fact * j;
    j = j -1;
}
console.log("Factorial of", num, "is:", fact);

//Write a program to reverse a given number using a while loop.
let num1: number = 1234;
let rev: number = 0;
while(num1 > 0){
    let digit = num1 % 10;
    rev = rev * 10 + digit;
    num1 = Math.floor(num1/10);
}
console.log('Reversed number is:', rev);

//Write a program to check if a given number is a prime number using a while loop. 
let primeNumber: number = 29;
let isPrime: boolean = true;
let k = 2;
while(k*k <= primeNumber){
    if(primeNumber%2 === 0){
        isPrime = false;
        break;
    }
    k = k+1;
}
console.log(primeNumber, "is", isPrime ? " a prime number": "not a prime number");

//Write a program to find the largest digit in a given number using a while loop. 
let numberTocheck: number = 3456789;
let largestNumber: number = 0;
while(numberTocheck > 0){
    let digit: number = numberTocheck % 10;
    if(digit > largestNumber){
        largestNumber = digit;
    }
    numberTocheck = Math.floor(numberTocheck/10);
}
console.log("largest Digit is:", largestNumber);

//Write a program to check if a given number is a palindrome using a while loop. 
let numberToreverse: number = 34567;
let rev1 = 0;
let originalNumber:number = numberToreverse;
while(numberToreverse > 0){
    let digit = numberToreverse % 10;
    rev1 = rev1 * 10 + digit;
    numberToreverse = Math.floor(numberToreverse/10);
}
console.log("reversed number is:", rev1);
if(rev1 === originalNumber){
    console.log(originalNumber, "is a palindrome");
}else{
    console.log(originalNumber, "is not a bloody palindrome");
}

//Find duplicate values in an array.
const productIds: number[] = [101, 102, 103, 101, 104, 102, 105, 101];

for (let i = 0; i < productIds.length; i++){
    let count = 0;
for(let j=0; j< productIds.length; j++){
    if(productIds[i] === productIds[j]){
        count++;
    }
}
    if(count > 1){
        console.log(productIds[i], 'occurs', count, 'times');
    }
}

//Find the largest number in an array.
const numbers: number[] = [12, 45, 7, 89, 23, 56];
let largest = 0;
for(let i=0; i<numbers.length; i++){
    if(largest < numbers[i]){
        largest = numbers[i];
    }
}
console.log("Largest number is: ", largest);

//Find the smallest number in an array.
const numbers1: number[] = [34, 12, 67, 5, 29, 18];
let smallest = numbers1[0];
for(let i=1; i<numbers1.length; i++){
    if(smallest > numbers1[i]){
        smallest = numbers1[i];
    }
}
console.log("Smallest Number is: ", smallest);

//Write a program to count how many numbers are greater than or equal to 60
const scores: number[] = [45, 80, 32, 90, 67, 80, 55];
let count = 0;
for(let i=0; i<scores.length; i++){
    if(scores[i] >= 60){
        count++
    }
}
console.log('Number of passing scores:', count);

//Problem: Calculate the sum of all even numbers in an array.

const Evenumbers: number[] = [12, 7, 8, 15, 20, 3, 6];
let sum1 = 0;
for(let i=0; i<Evenumbers.length; i++){
    if(Evenumbers[i] % 2 === 0){
        sum1 = sum1 + Evenumbers[i];
    }
}
console.log("Sum of even numbers: ", sum1);

//Write a program to reverse the string using a basic for loop.
const OGword: string = 'Playwright';
let reverse:string = '';
for(let i=OGword.length-1; i>=0; i--){
        reverse = reverse + OGword[i];
}
console.log("Reverse of string is:", reverse);

//Count how many numbers are greater than 10 and their sum.
const number: number[] = [12, 5, 18, 7, 24, 9, 30, 11];
let count1 = 0;
let sum2 = 0;
for(let i=0; i<number.length; i++){
    if(number[i] > 10){
        count1++;
        sum2 = sum2 + number[i];
    }
}
console.log('Numbers greater than 10 are:',count1);
console.log("Sum of numbers greater than 10:", sum2);


//Problem: Given the following product prices, find the highest price and calculate the total price.]
const prices: number[] = [450, 250, 800, 350, 600];

let highestPrice = 0;
let totalPrice = 0;
for(let i=0; i<prices.length; i++){
    if(highestPrice <prices[i]){
        highestPrice = prices[i];
    }
    totalPrice = totalPrice + prices[i];
}
console.log("Highest Price:", highestPrice);
console.log("Total Price:", totalPrice);

//array objects
const employees = [
    { name: 'Rahul', salary: 25000 },
    { name: 'Amit', salary: 35000 },
    { name: 'Priya', salary: 30000 },
    { name: 'Sneha', salary: 40000 }
];
for(const emp of employees){
    console.log(emp.name);
}
let salaries=0;
for(let sal of employees){
    salaries = salaries + (sal.salary);
}
console.log('Total salary is:',salaries);
let highestSalary = employees[0];
for(let i=1; i<employees.length; i++){
    if(highestSalary.salary < employees[i].salary){
        highestSalary = employees[i];
    }
}
console.log('Emp with highest salary is:', highestSalary);

//Scenario: Employee salary analysis
const empSalaryDetails = [
    { name: 'Rahul', salary: 25000, department: 'QA' },
    { name: 'Amit', salary: 35000, department: 'Development' },
    { name: 'Priya', salary: 30000, department: 'QA' },
    { name: 'Sneha', salary: 40000, department: 'Development' },
    { name: 'Karan', salary: 28000, department: 'QA' }
];
for (const deptQA of empSalaryDetails) {
    if (deptQA.department === 'QA') {
        console.log(deptQA.name);
    }
}
// Count how many employees belong to QA.
let qaEmployeeCount = 0;
for (const employee of empSalaryDetails) {
    if (employee.department === 'QA') {
        qaEmployeeCount++;
    }
}
console.log('Number of QA employees:', qaEmployeeCount);
//Calculate the total salary of QA employees.
let totalSal = 0;
for(const emp of empSalaryDetails){
    if(emp.department === 'QA'){
        totalSal = totalSal + (emp.salary)
    }
}
console.log("Total Salary is", totalSal);
//Find the highest-paid employee in the QA department.
let highest = 0;
for(const emp of empSalaryDetails){
    if(emp.department === 'QA' && emp.salary > highest){
        highest = emp.salary;
    }
}
console.log('Highest QA salary is:', highest);

const employees1 = [
    { name: 'Rahul', age: 25 },
    { name: 'Amit', age: 35 },
    { name: 'Priya', age: 28 }
];
for(let names of employees1){
    console.log(names.name);
}

const prices1 = [25, 60, 80, 40, 100];
const sortrdPrices = prices1.filter(prices1 => prices1 > 50);
console.log(sortrdPrices);
console.log(sortrdPrices.length);

