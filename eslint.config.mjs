// @ts-check Let TS check this config file

import zotero from "@zotero-plugin/eslint-config";

export default [
  { ignores: ["website/**"] },
  ...zotero({
    overrides: [
      {
        files: ["**/*.{ts,tsx}"],
        rules: {
          "@typescript-eslint/no-unused-vars": [
            "error",
            {
              argsIgnorePattern: "^_",
              varsIgnorePattern: "^_",
              caughtErrors: "none",
              ignoreRestSiblings: true,
            },
          ],
        },
      },
      {
        // Vendored from zotero/translators; its ambient `import Z = Zotero` aliases look unused.
        files: ["addon/content/translators/**"],
        rules: {
          "@typescript-eslint/no-unused-vars": "off",
        },
      },
      {
        files: ["scripts/**/*.{js,mjs}", "packages/*/scripts/**/*.{js,mjs}"],
        languageOptions: {
          globals: {
            console: "readonly",
            process: "readonly",
            fetch: "readonly",
            URL: "readonly",
            setTimeout: "readonly",
            clearTimeout: "readonly",
          },
        },
      },
    ],
  }),
];
