export default {
  testEnvironment: 'node',
  injectGlobals: true,
  transform: {
    '^.+\\.(js|ts|mjs|cjs)$': '@swc/jest',
  },
  setupFilesAfterEnv: ['./tests/setup.js']
};