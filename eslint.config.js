import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import autoImport from 'eslint-plugin-auto-import'

export default [
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,vue}'],
  },

  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**'],
  },

  {
    name: 'app/base-config',
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  skipFormatting,

  //  автоимпорты
  {
    plugins: {
      'auto-import': autoImport,
    },
    name: 'app/auto-imports',
    files: ['**/*.{js,jsx,ts,tsx,vue}'],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    rules: {
      'auto-import/no-unresolved': 'error',
    },
    settings: {
      'auto-import': {
        dts: ['./auto-imports.d.ts'],
      },
    },
  },
]
