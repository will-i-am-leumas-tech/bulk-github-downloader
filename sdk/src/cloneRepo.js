const { execSync } = require("child_process");

function cloneRepo(url, destination, options = {}) {
  const { verbose = true } = options;

  try {
    if (verbose) {
      console.log(`Cloning: ${url}`);
      console.log(`Into: ${destination}\n`);
    }

    execSync(`git clone "${url}" "${destination}"`, {
      stdio: verbose ? "inherit" : "pipe"
    });

    return {
      success: true,
      url,
      destination,
      error: null
    };
  } catch (error) {
    return {
      success: false,
      url,
      destination,
      error: error.message
    };
  }
}

module.exports = {
  cloneRepo
};