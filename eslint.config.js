import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  js.configs.recommended, // the standard rule set
  { ignores: ["Learning/"] },
  { languageOptions: { globals: globals.node } }, // Node's globals (process, console...)
  { rules: { eqeqeq: "error" } }, // ban == and !=
  prettier, // leave formatting to Prettier
];
