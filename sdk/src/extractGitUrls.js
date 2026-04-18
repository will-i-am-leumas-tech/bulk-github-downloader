const { walkValues } = require("./utils");

/**
 * Extracts any git-style URL that contains ".git" from JSON data.
 * Works regardless of key names.
 */
function extractGitUrlsFromJson(jsonData) {
  const allStrings = walkValues(jsonData);
  const urls = new Set();

  const gitUrlRegex = /\b(?:https?:\/\/|git@)[^\s"'<>]+?\.git\b/gim;

  for (const str of allStrings) {
    if (!str.includes(".git")) continue;

    const matches = str.match(gitUrlRegex);
    if (!matches) continue;

    for (const match of matches) {
      urls.add(match.trim());
    }
  }

  return Array.from(urls);
}

module.exports = {
  extractGitUrlsFromJson
};