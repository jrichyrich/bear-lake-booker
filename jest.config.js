const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  testEnvironment: "node",
  // Cheerio uses require(). Transform only its ESM selector parser in Jest.
  transformIgnorePatterns: ["/node_modules/(?!css-what/)"],
  transform: {
    "css-what/.+[.]js$": ["ts-jest", { tsconfig: { allowJs: true } }],
    ...tsJestTransformCfg,
  },
};