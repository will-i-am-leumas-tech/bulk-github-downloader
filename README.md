# 🚀 Bulk GitHub Downloader

A lightweight, reusable Node.js SDK + CLI-style scripts for extracting and bulk cloning Git repositories from JSON, CSV, or TXT files.

---

## ✨ Features

* 🔍 Automatically scans files for `.git` URLs
* 📦 Supports multiple input formats:

  * JSON
  * CSV
  * TXT
* 🧠 Deep parsing (nested JSON supported)
* ♻️ Deduplicates repositories automatically
* 📁 Each repo cloned into its own folder
* ⚡ Fast and minimal (no external dependencies)
* 🧩 SDK-based (fully reusable in other projects)

---

## 📁 Project Structure

```
bulk-github-downloader/
│
├── json-bulk-download.js
├── csv-bulk-download.js
├── txt-bulk-download.js
├── example.js
│
├── repos.json
├── repos.csv
├── repos.txt
│
└── sdk/
    ├── index.js
    ├── package.json
    └── src/
        ├── cloneManyRepos.js
        ├── cloneRepo.js
        ├── fileLoaders.js
        ├── utils.js
        └── extractors/
            ├── json.js
            ├── csv.js
            └── txt.js
```

---

## ⚙️ Requirements

* Node.js (v14+ recommended)
* Git installed and available in PATH

Verify:

```bash
node -v
git --version
```

---

## 🚀 Quick Start

### 1. Clone this repo

```bash
git clone https://github.com/will-i-am-leumas-tech/bulk-github-downloader.git
cd bulk-github-downloader
```

---

## 📥 Usage

All scripts follow the same pattern:

```bash
node <script> <input-file> [output-directory]
```

If no output directory is provided, one is auto-generated.

---

## 🟦 JSON Example

### Run:

```bash
node json-bulk-download.js ./repos.json
```

### Custom Output:

```bash
node json-bulk-download.js ./repos.json ./downloads/json
```

### Example `repos.json`

```json
{
  "projects": [
    { "repo": "https://github.com/nodejs/node.git" },
    { "repo": "https://github.com/expressjs/express.git" }
  ],
  "nested": {
    "tools": [
      "https://github.com/axios/axios.git",
      "git@github.com:chalk/chalk.git"
    ]
  }
}
```

---

## 🟨 CSV Example

### Run:

```bash
node csv-bulk-download.js ./repos.csv
```

### Example `repos.csv`

```csv
name,repo
Node,https://github.com/nodejs/node.git
Express,https://github.com/expressjs/express.git
Axios,https://github.com/axios/axios.git
```

---

## 🟩 TXT Example

### Run:

```bash
node txt-bulk-download.js ./repos.txt
```

### Example `repos.txt`

```txt
https://github.com/nodejs/node.git
https://github.com/expressjs/express.git
clone this too: git@github.com:axios/axios.git
```

---

## 📂 Output Structure

```
downloads/
├── node/
├── express/
├── axios/
```

* Each repo gets its own folder
* Duplicate repos are skipped automatically
* Name collisions are handled safely

---

## 🧠 SDK Usage (Advanced)

You can use the SDK directly in your own apps:

```js
const {
  loadJsonFile,
  extractGitUrlsFromJson,
  cloneManyRepos
} = require("./sdk");

const data = loadJsonFile("./repos.json");
const urls = extractGitUrlsFromJson(data);

const result = cloneManyRepos(urls, {
  outputDir: "./downloads",
  verbose: true
});

console.log(result);
```

---

## 🔧 CLI Arguments

| Argument              | Description                   |
| --------------------- | ----------------------------- |
| input file            | Path to JSON / CSV / TXT file |
| output dir (optional) | Where repos will be cloned    |

---

## ⚠️ Notes

* Only URLs containing `.git` are detected
* Git must be installed globally
* Private repos require proper SSH keys or auth

---

## 🧩 Future Improvements

* Support GitHub URLs without `.git`
* `--dry-run` mode
* `--skip-existing`
* `--pull-if-exists`
* Logging failed clones
* Parallel cloning

---

## 💡 Use Cases

* Bulk cloning cybersecurity tools
* Downloading learning repos
* Backing up GitHub collections
* Automating dev environments

---

## 👤 Author

**William Bermudez**
Leumas Technologies

---

## 🪪 License

MIT
