import tseslint from 'typescript-eslint';
import eslintPluginImport from 'eslint-plugin-import';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintPluginUnusedImports from 'eslint-plugin-unused-imports';

export default [
  {
    ignores: [
      'dist',
      'test',
      'node_modules',
      '*.js',
      '*.json',
      'coverage',
      'eslint.config.mjs',
    ],
  },

  ...tseslint.configs.recommended,
  ...tseslint.configs.stylistic,

  {
    files: ['**/*.ts'],
    plugins: {
      import: eslintPluginImport,
      prettier: eslintPluginPrettier,
      'unused-imports': eslintPluginUnusedImports,
    },
    rules: {
      'prettier/prettier': 'error',
      camelcase: ['error', { properties: 'always' }],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' },
      ],
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],
      'import/order': 'off',
    },
  },
  {
    files: [
      '**/*.service.ts',
      '**/*.entity.ts',
      '**/*.dto.ts',
      '**/*.service.spec.ts',
      '**/*.controller.ts',
    ],
    rules: {
      camelcase: 'off',
    },
  },
];
