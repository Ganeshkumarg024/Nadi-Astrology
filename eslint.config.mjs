import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: [".next/**", ".next-dev/**", "out/**", "node_modules/**"],
  },
  {
    rules: {
      // This is intentionally used to rehydrate localStorage after static
      // markup hydrates, avoiding a client/server content mismatch.
      "react-hooks/set-state-in-effect": "off",
    },
  },
];
