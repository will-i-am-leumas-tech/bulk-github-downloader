const { extractGitUrlsFromJson } = require("./src/extractors/json");
const { extractGitUrlsFromCsvText } = require("./src/extractors/csv");
const { extractGitUrlsFromTxt } = require("./src/extractors/txt");
const { cloneRepo } = require("./src/cloneRepo");
const { cloneManyRepos } = require("./src/cloneManyRepos");
const { loadJsonFile, loadTextFile } = require("./src/fileLoaders");

module.exports = {
  extractGitUrlsFromJson,
  extractGitUrlsFromCsvText,
  extractGitUrlsFromTxt,
  cloneRepo,
  cloneManyRepos,
  loadJsonFile,
  loadTextFile
};