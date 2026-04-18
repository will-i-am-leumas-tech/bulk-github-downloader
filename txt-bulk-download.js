const path = require("path");
const {
  loadTextFile,
  extractGitUrlsFromTxt,
  cloneManyRepos
} = require("./sdk");

function printUsage() {
  console.log(`
Usage:
  node txt-bulk-download.js <txt-file> [output-dir]

Example:
  node txt-bulk-download.js .\\repos.txt
  node txt-bulk-download.js .\\repos.txt D:\\Leumas\\Downloads\\TxtRepos
`);
}

async function main() {
  const inputFile = process.argv[2];
  const outputDir = process.argv[3]
    ? path.resolve(process.argv[3])
    : path.resolve(process.cwd(), `txt-downloads-${Date.now()}`);

  if (!inputFile) {
    printUsage();
    process.exit(1);
  }

  try {
    const txt = loadTextFile(inputFile);
    const urls = extractGitUrlsFromTxt(txt);

    if (!urls.length) {
      console.log("No git URLs found inside the TXT file.");
      process.exit(0);
    }

    console.log(`Found ${urls.length} git URL(s).\n`);

    const result = cloneManyRepos(urls, {
      outputDir,
      verbose: true
    });

    console.log("\nDone.");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Failed:", error.message);
    process.exit(1);
  }
}

main();