const fs = require("fs");

function computePolkadotScore(art) {
  const lines = art.split("\n");
  const polkadots = new Set(["O"]);

  let pupils = 0;
  for (const line of lines) {
    if (line.includes("• ; •")) {
      pupils = (line.match(/•/g) || []).length;
      break;
    }
  }

  let leftLip = -1;
  let rightLip = -1;
  let k = 0;

  for (const line of lines) {
    const idx = line.indexOf("~~~~~~");

    if (idx !== -1) {
      k++;

      if (k === 2) {
        leftLip = idx;
        rightLip = idx + 6;
        break;
      }
    }
  }

  let inside = 0;
  let outside = 0;

  for (const line of lines) {
    for (let x = 0; x < line.length; x++) {
      if (polkadots.has(line[x])) {
        if (x >= leftLip && x < rightLip) inside++;
        else outside++;
      }
    }
  }

  return outside + inside * pupils;
}

const input = fs.readFileSync("input.txt", "utf8");
console.log(computePolkadotScore(input));
