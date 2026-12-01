import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const ignores = {
  ignores: [".next/**", "node_modules/**", "out/**", "public/**", "assistant-worker/**", "dawood-assets/**"]
};

// Static export uses unoptimized images, so plain <img> with width/height is intended.
const rules = {
  rules: {
    "@next/next/no-img-element": "off"
  }
};

const config = [ignores, ...nextVitals, ...nextTypescript, rules];

export default config;
