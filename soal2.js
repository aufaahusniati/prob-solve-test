const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function denseRanking(scores, gitsScores) {
  const uniqueScores = [...new Set(scores)].sort((a, b) => b - a);

  let result = [];

  for (let score of gitsScores) {
    let rank = 1;

    while (rank <= uniqueScores.length && score < uniqueScores[rank - 1]) {
      rank++;
    }

    result.push(rank);
  }

  return result;
}

rl.question("Enter number of players: ", (n) => {
  const playersCount = parseInt(n);

  rl.question("Enter players scores: ", (scoresInput) => {
    const scores = scoresInput.split(" ").map(Number);

    rl.question("Enter number of games played by GITS: ", (g) => {
      rl.question("Enter GITS scores: ", (gitsInput) => {
        const gitsScores = gitsInput.split(" ").map(Number);

        const result = denseRanking(scores, gitsScores);

        console.log("GILTS results:");
        console.log(result.join(" "));

        rl.close();
      });
    });
  });
});
