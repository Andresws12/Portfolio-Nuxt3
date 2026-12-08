// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import tsParser from '@typescript-eslint/parser'
import eslintConfigPrettier from 'eslint-config-prettier'
import vueA11y from 'eslint-plugin-vuejs-accessibility'

const a11yConfigs = vueA11y.configs['flat/recommended']
// Avisos hasta que el paso 4 corrija los errores de accesibilidad existentes.
const a11yAsWarnings = {
  rules: Object.fromEntries(
    Object.keys(Object.assign({}, ...a11yConfigs.map((c) => c.rules ?? {}))).map((r) => [
      r,
      'warn',
    ]),
  ),
}

export default withNuxt([
  // The static design prototype is not part of the app.
  { ignores: ['design/**'] },
  // Workaround for missing parser configuration due to generation failure
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tsParser,
      },
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsParser,
    },
  },
  {
    rules: {
      'vue/multi-word-component-names': 'off',
      'no-unused-vars': 'off',
    },
  },
  ...a11yConfigs,
  a11yAsWarnings,
  eslintConfigPrettier,
])
