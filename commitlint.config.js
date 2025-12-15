export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "subject-case": [0],
    "header-max-length": [2, "always", 150],
    "scope-empty": [2, "never"], // scope is required
    "scope-case": [0], // allow any case for scope
  },
};
