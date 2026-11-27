const fs = require("fs");
const path = require("path");

const IDS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 25, 26, 39, 40, 54, 55, 58, 59, 63, 64, 65,
  66, 67, 68, 92, 93, 94, 129, 130, 133, 134, 135, 136, 143, 147, 148, 149, 150, 151,
  172, 446, 447, 448,
];

const BASE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";
const OUT_FOLDER = path.join(__dirname, "..", "assets", "pokemon");

async function downloadOne(id) {
  const file = path.join(OUT_FOLDER, id + ".png");
  if (fs.existsSync(file)) {
    console.log("already have", id + ".png");
    return true;
  }
  try {
    const response = await fetch(BASE + id + ".png");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(file, buffer);
    console.log("saved", id + ".png");
    return true;
  } catch (error) {
    console.log("FAILED", id + ".png -", error.message);
    return false;
  }
}

async function main() {
  if (typeof fetch !== "function") {
    console.log("Please install Node 18 or newer (check with: node -v)");
    return;
  }
  fs.mkdirSync(OUT_FOLDER, { recursive: true });
  let failed = 0;
  for (let i = 0; i < IDS.length; i++) {
    const ok = await downloadOne(IDS[i]);
    if (!ok) failed++;
  }
  if (failed === 0) {
    console.log("\nDone! All " + IDS.length + " pictures are in assets/pokemon/");
  } else {
    console.log("\n" + failed + " picture(s) failed. Check your internet and run the script again.");
  }
}

main();