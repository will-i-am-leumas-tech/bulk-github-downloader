const path = require("path");
const {
  loadJsonFile,
  extractGitUrlsFromJson,
  cloneManyRepos
} = require("./sdk");

function printUsage() {
  console.log(`
Usage:
  node json-bulk-download.js <json-file> [output-dir]

Example:
  node json-bulk-download.js .\\repos.json
  node json-bulk-download.js .\\repos.json D:\\Leumas\\Downloads\\JsonRepos
`);
}

async function main() {
  const inputFile = process.argv[2];
  const outputDir = process.argv[3]
    ? path.resolve(process.argv[3])
    : path.resolve(process.cwd(), `json-downloads-${Date.now()}`);

  if (!inputFile) {
    printUsage();
    process.exit(1);
  }

  try {
    const jsonData = loadJsonFile(inputFile);
    const urls = extractGitUrlsFromJson(jsonData);

    if (!urls.length) {
      console.log("No git URLs found inside the JSON file.");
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