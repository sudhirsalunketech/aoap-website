module.exports = {
  "*.{js,jsx,ts,tsx}": [
    "eslint",
    (filenames) =>
      `prettier --list-different ${filenames
        .map((filename) => `"${filename}"`)
        .join(" ")}`,
  ],
  "*.{json,md,scss,css,html,yml,yaml}": [
    (filenames) =>
      `prettier --list-different ${filenames
        .map((filename) => `"${filename}"`)
        .join(" ")}`,
  ],
};
