const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function generateA000124(n) {
  let result = [];
  let number = 1;
  let step = 1;

  for (let i = 0; i < n; i++) {
    result.push(number);
    number = number + step;
    step = step + 1;
  }

  return result.join("-");
}

rl.question("Enter the number: ", (answer) => {
  const n = parseInt(answer);

  if (isNaN(n) || n <= 0) {
    console.log("Please enter a positive integer");
  } else {
    console.log("Output:");
    console.log(generateA000124(n));
  }

  rl.close();
});
