import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import buttonMarkup from '../../components/button.html?raw';

export default {
  title: 'Components/Buttons',
};

export const AllVariants = {
  render: () => html`${unsafeHTML(buttonMarkup)}`,
};