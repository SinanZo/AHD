import parser from '@typescript-eslint/parser';

export default [
  { ignores: ['**/dist/**', '**/node_modules/**', '**/coverage/**'] },
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    // Establish a correctness baseline; broader style and accessibility rules
    // belong to a separate reviewed rollout, not an automatic source rewrite.
    rules: {
      'no-dupe-keys': 'error',
      'no-duplicate-case': 'error',
      'no-unreachable': 'error',
      'no-unsafe-finally': 'error',
      'no-empty-pattern': 'error',
      'no-debugger': 'error',
      'no-constant-binary-expression': 'error',
    },
  },
];
