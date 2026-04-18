const path = require("path");
const {
  loadTextFile,
  extractGitUrlsFromCsvText,
  cloneManyRepos
} = require("./sdk");

function printUsage() {
  console.log(`
Usage:
  node csv-bulk-download.js <csv-file> [output-dir]

Example:
  node csv-bulk-download.js .\\repos.csv
  node csv-bulk-download.js .\\repos.csv D:\\Leumas\\Downloads\\CsvRepos
`);
}

async function main() {
  const inputFile = process.argv[2];
  const outputDir = process.argv[3]
    ? path.resolve(process.argv[3])
    : path.resolve(process.cwd(), `csv-downloads-${Date.now()}`);

  if (!inputFile) {
    printUsage();
    process.exit(1);
  }

  try {
    const csvText = loadTextFile(inputFile);
    const urls = extractGitUrlsFromCsvText(csvText);

    if (!urls.length) {
      console.log("No git URLs found inside the CSV file.");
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