import eslintPluginImport from 'eslint-plugin-import'
import eslintPluginPromise from 'eslint-plugin-promise'
import eslintPluginUnusedImports from 'eslint-plugin-unused-imports'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import eslintConfigPrettier from 'eslint-config-prettier'
import tseslint from 'typescript-eslint'

export default [
  {
    files: ['**/*.{js,ts}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module'
    },
    plugins: {
      import: eslintPluginImport,
      promise: eslintPluginPromise,
      'unused-imports': eslintPluginUnusedImports,
      prettier: eslintPluginPrettier
    },
    rules: {
      /** ⚡️ Quy tắc phát hiện lỗi phổ biến */
      'no-unused-vars': 'warn',
      'no-console': 'warn',
      'no-debugger': 'error',
      eqeqeq: ['error', 'always'],
      'no-constant-condition': 'warn',
      'no-empty': 'warn',

      /** ⚡️ Quản lý import */
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          alphabetize: { order: 'asc', caseInsensitive: true }
        }
      ],
      'import/no-unresolved': 'off',

      /** ⚡️ Promise */
      'promise/always-return': 'warn',
      'promise/no-return-wrap': 'error',
      'promise/catch-or-return': 'warn',

      /** ⚡️ Dọn rác import */
      'unused-imports/no-unused-imports': 'warn',

      /** ⚡️ Tích hợp Prettier */
      'prettier/prettier': 'error',

      /** ⚡️ Style cơ bản */
      semi: ['error', 'always'],
      quotes: ['error', 'single'],
      indent: ['error', 2],

      /** ⚡️ Tắt rule xung đột với Prettier */
      ...eslintConfigPrettier.rules
    }
  },

  /** ⚡️ TypeScript support */
  ...tseslint.config({
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn'],
      '@typescript-eslint/explicit-function-return-type': 'off'
    }
  })
]
