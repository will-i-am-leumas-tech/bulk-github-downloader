const { walkValues, extractGitUrlsFromStrings } = require("../utils");

function extractGitUrlsFromJson(jsonData) {
  const allStrings = walkValues(jsonData);
  return extractGitUrlsFromStrings(allStrings);
}

module.exports = {
  extractGitUrlsFromJson
};