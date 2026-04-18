const { extractGitUrlsFromStrings } = require("../utils");

function extractGitUrlsFromTxt(txt) {
  const lines = String(txt || "").split(/\r?\n/);
  return extractGitUrlsFromStrings(lines);
}

module.exports = {
  extractGitUrlsFromTxt
};