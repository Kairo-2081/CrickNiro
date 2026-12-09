import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  { ignores: ["Learning/"] },
  js.configs.recommended,
  { languageOptions: { globals: globals.node } },
  { rules: { eqeqeq: "error" } },
  prettier,
];
