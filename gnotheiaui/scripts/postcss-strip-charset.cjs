// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
//
// Removes every `@charset` at-rule from compiled stylesheets.
//
// Third-party Sass libraries (e.g. ag-grid's `grid-styles` mixin) emit
// `@charset "UTF-8"` inline. When multiple Sass files are concatenated the
// rule ends up in the middle of the output, which is invalid CSS and makes
// esbuild report `invalid-@charset`. `@charset` is not needed in the bundled
// file: the application is served as UTF-8 and CSS defaults to UTF-8 anyway.
module.exports = () => ({
  postcssPlugin: 'strip-charset',
  AtRule: {
    charset(atRule) {
      atRule.remove();
    },
  },
});
module.exports.postcss = true;
