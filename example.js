const path = require("path");
const {
  loadJsonFile,
  extractGitUrlsFromJson,
  cloneManyRepos
} = require("./sdk");

const jsonData = loadJsonFile(path.resolve(__dirname, "repos.json"));
const urls = extractGitUrlsFromJson(jsonData);

console.log("Extracted URLs:");
console.log(urls);

const result = cloneManyRepos(urls, {
  outputDir: path.resolve(__dirname, "example-downloads"),
  verbose: true
});

console.log("\nFinal Result:");
console.log(JSON.stringify(result, null, 2));