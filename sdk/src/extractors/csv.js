const { extractGitUrlsFromStrings } = require("../utils");

function extractGitUrlsFromCsvText(csvText) {
  const lines = String(csvText || "").split(/\r?\n/);
  return extractGitUrlsFromStrings(lines);
}

module.exports = {
  extractGitUrlsFromCsvText
};