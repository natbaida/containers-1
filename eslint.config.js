import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.js"],
    ignores: ["dist/*", "coverage/*"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,       // Node.js (console, process и т.д.)
        ...globals.browser,    // браузер (document, window)
        ...globals.jest        // Jest (describe, test, expect)
      }
    }
  }
]);
