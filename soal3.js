const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function highestPalindrome(s, k) {
  const arr = s.split("");
  const n = arr.length;
  const possibilities = [];

  function makePalindrome(left, right, k, currentArr = arr.slice()) {
    if (left >= right) {
      possibilities.push(currentArr.join(""));
      return;
    }

    if (currentArr[left] !== currentArr[right]) {
      if (k <= 0) return;

      let branch1 = currentArr.slice();
      branch1[left] = branch1[right];
      makePalindrome(left + 1, right - 1, k - 1, branch1);

      let branch2 = currentArr.slice();
      branch2[right] = branch2[left];
      makePalindrome(left + 1, right - 1, k - 1, branch2);

      return;
    }

    return makePalindrome(left + 1, right - 1, k, currentArr);
  }

  makePalindrome(0, n - 1, k);

  if (possibilities.length === 0) {
    console.log("Output: -1");
    console.log(
      "Penjelasan: Tidak dapat membentuk palindrome dengan k perubahan."
    );
    return "-1";
  }

  let highest = possibilities[0];
  for (let p of possibilities) {
    if (parseInt(p) > parseInt(highest)) highest = p;
  }

  console.log("Palindrome:");
  possibilities.forEach((p, i) => console.log(`${i + 1}. ${s} => ${p}`));
  console.log("Output:", highest);
  console.log(
    `Penjelasan: Dari bentuk palindrome yang diperoleh maka highest palindrome-nya adalah ${highest} dikarenakan ${highest} > ${s}.`
  );

  return highest;
}

rl.question("Enter string number: ", (s) => {
  rl.question("Enter k: ", (k) => {
    highestPalindrome(s.trim(), parseInt(k));
    rl.close();
  });
});
