
import { resolve } from 'node:path';

/** @type { import('@storybook/web-components-vite').StorybookConfig } */
const config = {
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'
  ],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs'
  ],
  framework: '@storybook/web-components-vite',
  viteFinal: async (config) => {
    config.base = '/design-system/';

    config.css ??= {};
    config.css.preprocessorOptions ??= {};
    config.css.preprocessorOptions.scss ??= {};

    config.css.preprocessorOptions.scss.loadPaths = [
      ...(config.css.preprocessorOptions.scss.loadPaths ?? []),
    resolve(process.cwd(), '..')
    ];

    return config;
  }
};

export default config;
