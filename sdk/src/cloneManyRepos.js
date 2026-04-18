const path = require("path");
const { cloneRepo } = require("./cloneRepo");
const {
  ensureDir,
  repoNameFromUrl,
  ensureUniqueFolder
} = require("./utils");

function cloneManyRepos(urls = [], options = {}) {
  const {
    outputDir = path.resolve(process.cwd(), `bulk-github-downloads-${Date.now()}`),
    verbose = true
  } = options;

  ensureDir(outputDir);

  const uniqueUrls = Array.from(new Set(urls));
  const results = [];

  for (const url of uniqueUrls) {
    const repoName = repoNameFromUrl(url);
    const repoFolder = ensureUniqueFolder(outputDir, repoName);
    const result = cloneRepo(url, repoFolder, { verbose });
    results.push(result);
  }

  return {
    outputDir,
    totalFound: uniqueUrls.length,
    successCount: results.filter((item) => item.success).length,
    failCount: results.filter((item) => !item.success).length,
    results
  };
}

module.exports = {
  cloneManyRepos
};