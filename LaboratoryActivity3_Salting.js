// Base number
const base = 7;
// Problem 1: Grade Calculator
function calculateGrade(score) {
  if (score >= 90 && score <= 100) {
    return 'A';
  } else if (score >= 80 && score <= 89) {
    return 'B';
  } else if (score >= 70 && score <= 79) {
    return 'C';
  } else if (score >= 60 && score <= 69) {
    return 'D';
  } else {
    return 'F';
  }
}
const score = base * 10 + 5; // 7 * 10 + 5 = 75
console.log(`Score: ${score}, Grade: ${calculateGrade(score)}`);
// Problem 2: Star Pattern
function showStars(rows) {
  for (let i = 1; i <= rows; i++) {
    console.log('*'.repeat(i));
  }
}
const rows = base + 2; // 7 + 2 = 9
console.log(`Star pattern with ${rows} rows:`);
showStars(rows);
// Problem 3: Prime Number Checker
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}
const numberToCheck = base + 10; // 7 + 10 = 17
console.log(`${numberToCheck} is prime? ${isPrime(numberToCheck)}`);
// Problem 4: Multiplication Table
function multiplicationTable(n) {
  console.log(`Multiplication table of ${n}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}
multiplicationTable(base);
