import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";


export default [
  { ignores: ["Learning/"] }, // skip the separate learning repo
  js.configs.recommended, // the standard rule set
  ...tseslint.configs.recommended,
  { languageOptions: { globals: globals.node } }, // Node's globals (process, console...)
  { rules: { eqeqeq: "error" } }, // ban == and !=
  prettier, // leave formatting to Prettier
];