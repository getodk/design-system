
import '../central-frontend/apps/central/src/assets/css/bootstrap.css';
import '../central-frontend/apps/central/src/assets/css/material-symbols.css';
import '../src/styles/tokens.scss';
import '../src/styles/central-preview.scss';

/** @type { import('@storybook/web-components-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
