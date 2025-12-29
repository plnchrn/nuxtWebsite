import stylelintPrettier from "stylelint-prettier";
import tailwindConfig from "stylelint-config-tailwindcss";
import recessOrderConfig from "stylelint-config-recess-order";

export default {
  extends: [tailwindConfig, recessOrderConfig],
  plugins: [stylelintPrettier, "stylelint-scss"], // Добавляем плагин stylelint-scss
  rules: {
    "prettier/prettier": "error",
    // "prettier/prettier": true,
    "at-rule-no-unknown": null, // Отключаем стандартное правило
    "scss/at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: [
          "tailwind",
          "apply",
          "variants",
          "responsive",
          "screen",
        ], // Разрешаем Tailwind-директивы
      },
    ],
  },
  ignoreFiles: ["node_modules/**", "dist/**", "build/**", "**/*.html"],
  overrides: [
    {
      files: ["**/*.vue"],
      customSyntax: "postcss-html",
    },
    {
      files: ["**/*.scss"],
      customSyntax: "postcss-scss",
    },
  ],
};
