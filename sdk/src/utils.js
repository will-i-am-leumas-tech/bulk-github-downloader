const fs = require("fs");
const path = require("path");

function walkValues(value, foundStrings = []) {
  if (typeof value === "string") {
    foundStrings.push(value);
    return foundStrings;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      walkValues(item, foundStrings);
    }
    return foundStrings;
  }

  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) {
      walkValues(value[key], foundStrings);
    }
    return foundStrings;
  }

  return foundStrings;
}

function extractGitUrlsFromStrings(strings = []) {
  const urls = new Set();

  const gitUrlRegex = /\b(?:https?:\/\/|git@)[^\s"'<>]+?\.git\b/gim;

  for (const str of strings) {
    if (typeof str !== "string") continue;
    if (!str.includes(".git")) continue;

    const matches = str.match(gitUrlRegex);
    if (!matches) continue;

    for (const match of matches) {
      urls.add(match.trim());
    }
  }

  return Array.from(urls);
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function repoNameFromUrl(url) {
  let name = url.split("/").pop() || "repo";
  name = name.replace(/\.git$/i, "");
  name = name.replace(/[<>:"/\\|?*\x00-\x1F]/g, "-");
  return name || "repo";
}

function ensureUniqueFolder(baseDir, folderName) {
  let finalPath = path.join(baseDir, folderName);

  if (!fs.existsSync(finalPath)) return finalPath;

  let i = 2;
  while (fs.existsSync(path.join(baseDir, `${folderName}-${i}`))) {
    i++;
  }

  return path.join(baseDir, `${folderName}-${i}`);
}

module.exports = {
  walkValues,
  extractGitUrlsFromStrings,
  ensureDir,
  repoNameFromUrl,
  ensureUniqueFolder
};