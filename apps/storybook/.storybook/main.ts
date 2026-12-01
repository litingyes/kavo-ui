import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath } from 'node:url';
import tsconfigPaths from 'vite-tsconfig-paths';

const repositoryRoot = fileURLToPath(new URL('../../../', import.meta.url));

const config: StorybookConfig = {
  stories: [
    '../stories/**/*.mdx',
    '../../../packages/react/src/**/*.stories.@(ts|tsx)',
    '../../../packages/knowledge/**/*.mdx',
  ],
  addons: [
    '@storybook/addon-docs',
    ...(process.env.STORYBOOK_DISABLE_A11Y === '1' ? [] : ['@storybook/addon-a11y']),
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !prop.parent || !/node_modules/u.test(prop.parent.fileName),
    },
  },
  viteFinal(viteConfig) {
    return {
      ...viteConfig,
      plugins: [...(viteConfig.plugins ?? []), tsconfigPaths({ root: repositoryRoot })],
    };
  },
};

export default config;
