import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  setupFiles: ["<rootDir>/tests/setup-env.ts"],
  // setupFilesAfterEnv: ["<rootDir>/tests/jest.setup.ts"],

  testMatch: [
    "**/tests/unit/**/*.spec.ts",
    "**/tests/integration/**/*.spec.ts",
    // "**/tests/e2e/**/*.spec.ts",
  ],

  roots: ["<rootDir>"],

  testTimeout: 60000,

  moduleNameMapper: {
    "^@common/(.*)$": "<rootDir>/src/common/$1",
    "^@modules/(.*)$": "<rootDir>/src/modules/$1",
    "^@config/(.*)$": "<rootDir>/src/common/modules/config/$1",
    "^@database/(.*)$": "<rootDir>/src/common/modules/database/$1",
  },

  transform: {
    "^.+\\.ts$": [
      "ts-jest",
      {
        tsconfig: "<rootDir>/tsconfig.json",
        isolatedModules: true,
      },
    ],
  },
};

export default config;
