import nextConfig from "eslint-config-next";

const config = [
  ...nextConfig.map((item) => {
    if (item.plugins && item.plugins["@next/next"]) {
      return {
        ...item,
        rules: {
          ...item.rules,
          "react/no-unescaped-entities": "off",
          "@next/next/no-img-element": "off",
          "react-hooks/set-state-in-effect": "off",
          "react-hooks/exhaustive-deps": "warn",
          "import/no-anonymous-default-export": "off",
        },
      };
    }
    return item;
  }),
];

export default config;
