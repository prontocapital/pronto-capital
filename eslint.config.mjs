import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default [
  ...nextCoreWebVitals,
  {
    ignores: [".next/**", "node_modules/**", "dist/**"],
    rules: {
      // Allow plain anchors for now; the app uses <a> in multiple places.
      "@next/next/no-html-link-for-pages": "off",

      // Existing components intentionally set state inside effects.
      "react-hooks/set-state-in-effect": "off"
    }
  }
];
