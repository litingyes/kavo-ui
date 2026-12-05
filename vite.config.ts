import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    singleQuote: true,
    semi: true,
    trailingComma: 'all',
    printWidth: 100,
    tabWidth: 2,
    arrowParens: 'always',
    // Prettier did not reorder manifests; keep this migration free of that churn.
    sortPackageJson: false,
    ignorePatterns: [
      '**/node_modules/**',
      '**/dist/**',
      '**/storybook-static/**',
      '**/coverage/**',
      '**/test-results/**',
      '**/playwright-report/**',
      '**/*.tsbuildinfo',
      'pnpm-lock.yaml',
      // Generated schema; must stay byte-identical to `knowledge:schemas` output.
      'packages/knowledge/schema/**',
    ],
  },
  lint: {
    plugins: [
      'eslint',
      'typescript',
      'react',
      'jsx-a11y',
      'import',
      'unicorn',
      'promise',
      'node',
      'vitest',
      'oxc',
    ],
    categories: {
      correctness: 'error',
      suspicious: 'error',
      perf: 'error',
      pedantic: 'error',
      // Oxfmt owns formatting, and restriction is an opinionated policy set.
      style: 'off',
      restriction: 'off',
      nursery: 'off',
    },
    options: {
      typeAware: true,
      // `tsc --noEmit` stays the authoritative type gate: tsrs is a TS 7 beta,
      // and the typecheck script must build tokens/knowledge first.
      typeCheck: false,
      reportUnusedDisableDirectives: 'error',
    },
    env: { browser: true, node: true },
    ignorePatterns: [
      '**/node_modules/**',
      '**/dist/**',
      '**/storybook-static/**',
      '**/coverage/**',
      '**/test-results/**',
      '**/playwright-report/**',
      '**/*.d.ts',
      'pnpm-lock.yaml',
      'packages/knowledge/schema/**',
      // The standalone consumer example resolves @kavo-ui packages from packed
      // tarballs that only the CI consumer job installs. Type-aware lint there
      // would otherwise fail on unresolved imports; `pnpm lint:consumer` runs
      // after that install instead.
      'examples/console/**',
    ],
    jsPlugins: [{ name: 'landmines', specifier: '@interfere/landmines' }],
    rules: {
      // Mirrors @interfere/landmines@0.4.0 configs/recommended.json.
      // Keep this list in sync when the plugin is upgraded.
      'landmines/no-clipboard-read-text': 'error',
      'landmines/no-cold-import-in-test': 'error',
      'landmines/no-cold-start-in-test': 'error',
      'landmines/no-conditional-expect': 'error',
      'landmines/no-elapsed-time-bound': 'error',
      'landmines/no-fixed-sleep': 'error',
      'landmines/no-flake-masking': 'error',
      'landmines/no-imported-mutation': 'error',
      'landmines/no-parameter-branch': 'error',
      'landmines/no-project-max-workers': 'error',
      'landmines/no-self-container-query': 'error',
      'landmines/no-shared-signal': 'error',
      'landmines/no-silent-catch': 'error',
      'landmines/no-stale-render-assertion': 'error',
      'landmines/no-styling-class-assertion': 'error',
      'landmines/no-test-doubles': 'error',
      'landmines/no-unsignaled-poll': 'error',
      'landmines/strict-msw': 'error',

      // Carried over from the previous ESLint configuration.
      'typescript/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      'eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'typescript/no-explicit-any': 'error',
      'typescript/no-non-null-assertion': 'error',
      'typescript/no-unsafe-argument': 'error',
      'typescript/no-unsafe-assignment': 'error',
      'typescript/no-unsafe-call': 'error',
      'typescript/no-unsafe-member-access': 'error',
      'typescript/no-unsafe-return': 'error',
      'react/rules-of-hooks': 'error',
      'react/exhaustive-deps': 'error',
      'eslint/max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
      'eslint/max-lines-per-function': [
        'error',
        { max: 120, skipBlankLines: true, skipComments: true },
      ],
      'import/no-unassigned-import': [
        'error',
        {
          allow: [
            '**/*.css',
            '@kavo-ui/tokens/css',
            '@kavo-ui/react/styles.css',
            '@fontsource-variable/geist',
            '@fontsource-variable/geist-mono',
            '@testing-library/jest-dom/vitest',
          ],
        },
      ],

      // Deliberate, documented exceptions:
      // - react-in-jsx-scope: React 17+ automatic JSX runtime.
      // - no-redeclare: zod value + inferred type declaration merging is valid TS.
      // - no-underscore-dangle: @kavo-ui/core exposes __*ForTests internals on purpose.
      // - valid-expect: Vitest supports expect(value, message); the rule misreports it.
      // - prefer-number-coercion: CSS values carry units, so parseFloat is intentional.
      // - The pedantic type-aware rules below fight React/Playwright idioms: effects
      //   return cleanup or undefined, JSX handlers return void, existence checks use
      //   truthiness, and framework params are mutable by design.
      'react/react-in-jsx-scope': 'off',
      'eslint/no-redeclare': 'off',
      'eslint/no-underscore-dangle': 'off',
      'vitest/valid-expect': 'off',
      'unicorn/prefer-number-coercion': 'off',
      'typescript/prefer-readonly-parameter-types': 'off',
      'typescript/strict-boolean-expressions': 'off',
      'typescript/no-confusing-void-expression': 'off',
      'typescript/strict-void-return': 'off',
      'typescript/consistent-return': 'off',
    },
    overrides: [
      {
        files: [
          '**/*.test.{ts,tsx}',
          '**/*.spec.ts',
          'tests/**/*.ts',
          '**/*.stories.{ts,tsx}',
          'apps/storybook/**/*.{ts,tsx}',
          'packages/knowledge/**/*.{ts,tsx}',
        ],
        rules: {
          'eslint/max-lines-per-function': 'off',
          'typescript/no-explicit-any': 'off',
          'typescript/no-non-null-assertion': 'off',
          'typescript/no-unsafe-argument': 'off',
          'typescript/no-unsafe-assignment': 'off',
          'typescript/no-unsafe-call': 'off',
          'typescript/no-unsafe-member-access': 'off',
          'typescript/no-unsafe-return': 'off',
          'typescript/no-unsafe-type-assertion': 'off',
          'jsx-a11y/no-autofocus': 'off',
          'jsx-a11y/no-static-element-interactions': 'off',
          'jsx-a11y/interactive-supports-focus': 'off',
        },
      },
      {
        files: ['packages/*/scripts/**/*.ts'],
        rules: {
          'typescript/no-unsafe-type-assertion': 'off',
        },
      },
    ],
  },
  staged: {
    '*.{js,mjs,cjs,jsx,ts,tsx}': 'vp check --fix --no-error-on-unmatched-pattern',
    '*.{css,md,mdx,html,yml,yaml,json,jsonc}': 'vp fmt --write --no-error-on-unmatched-pattern',
  },
});
