import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
// Static directory links load the exported HTML directly.
const config = [
  ...next,
  ...ts,
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
];
export default config;
