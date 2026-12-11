
const levels = [
  ['None', '--odk-shadow-none'],
  ['Small', '--odk-shadow-sm'],
  ['Medium', '--odk-shadow-md'],
  ['Large', '--odk-shadow-lg'],
  ['Extra large', '--odk-shadow-xl'],
];

export default {
  title: 'Foundations/Elevation',
};

export const ShadowScale = () => {
  const container = document.createElement('div');

  container.innerHTML = `
    <div style="font-family: var(--odk-font-family-sans); color: var(--odk-color-text); max-width: 850px;">
      <h1>Elevation</h1>
      <p>Shadow tokens for communicating depth and layering.</p>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 32px; margin-top: 40px;">
        ${levels.map(([name, token]) => `
          <div style="height: 120px; display: flex; align-items: center; justify-content: center; background: white; border-radius: var(--odk-radius-lg); box-shadow: var(${token});">
            <div style="text-align: center;">
              <strong>${name}</strong>
              <div><code style="font-size: 11px;">${token}</code></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  return container;
};
