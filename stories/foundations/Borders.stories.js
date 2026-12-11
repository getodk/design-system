
const radii = [
  ['None', '--odk-radius-none'],
  ['Small', '--odk-radius-sm'],
  ['Medium', '--odk-radius-md'],
  ['Large', '--odk-radius-lg'],
  ['Extra large', '--odk-radius-xl'],
  ['Full', '--odk-radius-full'],
];

export default {
  title: 'Foundations/Borders',
};

export const RadiusScale = () => {
  const container = document.createElement('div');

  container.innerHTML = `
    <div style="font-family: var(--odk-font-family-sans); color: var(--odk-color-text); max-width: 850px;">
      <h1>Borders and radii</h1>
      <p>Border widths and corner radii used across components.</p>

      <h2>Border widths</h2>
      <div style="display: flex; gap: 32px; flex-wrap: wrap; margin: 24px 0;">
        <div>
          <div style="width: 100px; border-top: var(--odk-border-width-thin) solid var(--odk-color-primary);"></div>
          <p>1px · Thin</p>
        </div>
        <div>
          <div style="width: 100px; border-top: var(--odk-border-width-medium) solid var(--odk-color-primary);"></div>
          <p>2px · Medium</p>
        </div>
      </div>

      <h2>Corner radii</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 24px; margin-top: 20px;">
        ${radii.map(([name, token]) => `
          <div>
            <div style="height: 90px; background: var(--odk-color-surface); border: 2px solid var(--odk-color-primary); border-radius: var(${token});"></div>
            <strong style="display: block; margin-top: 10px;">${name}</strong>
            <code style="font-size: 12px;">${token}</code>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  return container;
};
