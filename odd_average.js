function oddAverage(numbers) {
  const odds = [];
  for (const number of numbers) {
    if (number % 2 !== 0) {
      //console.log(number);
      odds.push(number);
    }
  }

  let sum = 0;
  for (const number of odds) {
    sum = sum + number;
  }

  const count = odds.length;

  console.log(odds);
  console.log("Total odd Number:", count);
  console.log("The sum of Odd Number:", sum);

  const avg = sum / count;
  return avg;
}



const numbers = [11, 22, 33, 44, 55, 66, 77];

const avg = oddAverage(numbers);

console.log("Average of the odd Number:", avg);
