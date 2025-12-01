import type { Config } from "eslintrc";

const config: Config = {
  extends: ["next/core-web-vitals", "prettier"],
  rules: {
    "@next/next/no-html-link-for-pages": "off",
    "react/display-name": "off",
  },
};

export default config;
