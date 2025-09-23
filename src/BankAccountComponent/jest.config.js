module.exports = {
  transformIgnorePatterns: [
    "node_modules/(?!(axios)/)", // transpile axios ESM
  ],
  testEnvironment: "jsdom", // required for React testing-library
};
