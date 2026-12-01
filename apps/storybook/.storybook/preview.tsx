import type { Preview } from '@storybook/react';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../../../packages/tokens/dist/tokens.css';
import '../../../packages/react/src/styles/index.css';
import './preview.css';

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
      attributeName: 'data-kavo-theme',
    }),
  ],
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/iu,
        date: /Date$/iu,
      },
    },
    backgrounds: {
      disable: true,
    },
    docs: {
      toc: true,
    },
  },
};

export default preview;
