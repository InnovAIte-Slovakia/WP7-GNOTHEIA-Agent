// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
// @ts-check
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const gjax = require('@gjax/eslint-plugin');
const noAwaitInPromise = require('eslint-plugin-no-await-in-promise');

module.exports = tseslint.config(
  {
    // Build-only files: excluded from the lint tsconfigs, so they cannot satisfy
    // type-aware rules (e.g. @gjax/await-observable). Must be a global ignore,
    // otherwise the shared TS config below still applies to them.
    ignores: ['**/environment.prod.ts'],
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended,
      noAwaitInPromise.configs.recommended,
    ],
    plugins: {
      '@gjax': gjax,
    },
    processor: angular.processInlineTemplates,
    rules: {
      '@gjax/await-observable': 'error',
      '@angular-eslint/component-selector': ['error', {
        prefix: 'lib',
        style: 'kebab-case',
        type: 'element',
      }],

      '@angular-eslint/directive-selector': ['error', {
        prefix: 'lib',
        style: 'camelCase',
        type: 'attribute',
      }],

      '@angular-eslint/prefer-inject': 'off',
      // Angular 22 migration adds Eager to preserve pre-v22 default change detection;
      // the OnPush preference rule flags that deliberate style.
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',

      indent: ['warn', 2, {
        SwitchCase: 1,

        ignoredNodes: [
          'PropertyDefinition[decorators]',
          'FunctionExpression > .params[decorators.length > 0]',
          'FunctionExpression > .params > :matches(Decorator, :not(:first-child))',
        ],
      }],
    },
  },
  {
    files: ['**/*.html'],
    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
    ],
    rules: {},
  }
);
