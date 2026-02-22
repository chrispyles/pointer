/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  transform: {
    '^.+\\.[tj]sx?$': 'babel-jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  testMatch: ['**/*.test.{ts,tsx}'],
  transformIgnorePatterns: ['/node_modules/'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/test/**',
    '!src/vite-env.d.ts',
    '!src/**/*.test.{ts,tsx}',
  ],
  coverageThreshold: {
    './src/state/': {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80,
    },
  },
};
