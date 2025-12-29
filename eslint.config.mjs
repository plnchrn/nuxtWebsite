import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt([
  {
    // ignores: ['node_modules/**'], // Ignore the node_modules folder
  },
  {
    plugins: {
      prettier: prettierPlugin,
    },
  },
  prettierConfig,
  {
    rules: {
      "prettier/prettier": "error",
    },
  },

  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "import/no-duplicates": "off",
      "@typescript-eslint/no-namespace": "off",
      "vue/no-v-html": "off",
    },
  },
]);
