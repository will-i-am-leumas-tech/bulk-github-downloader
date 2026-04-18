const path = require("path");
const { extractGitUrlsFromJson } = require("./extractGitUrls");
const { cloneRepo } = require("./cloneRepo");
const {
  ensureDir,
  repoNameFromUrl,
  ensureUniqueFolder
} = require("./utils");

/**
 * Clone all git repos found anywhere inside a JSON object.
 */
function cloneReposFromJson(jsonData, options = {}) {
  const {
    outputDir = path.resolve(process.cwd(), `bulk-cloned-repos-${Date.now()}`),
    verbose = true
  } = options;

  const urls = extractGitUrlsFromJson(jsonData);

  ensureDir(outputDir);

  const results = [];

  for (const url of urls) {
    const repoName = repoNameFromUrl(url);
    const destination = ensureUniqueFolder(outputDir, repoName);
    const result = cloneRepo(url, destination, { verbose });
    results.push(result);
  }

  return {
    outputDir,
    totalFound: urls.length,
    successCount: results.filter((r) => r.success).length,
    failCount: results.filter((r) => !r.success).length,
    urls,
    results
  };
}

module.exports = {
  cloneReposFromJson
};