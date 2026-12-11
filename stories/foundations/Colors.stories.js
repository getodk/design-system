const colors = [
  {
    name: 'Primary',
    tokens: [
      ['Primary', '--odk-color-primary'],
      ['Primary hover', '--odk-color-primary-hover'],
      ['Primary pressed', '--odk-color-primary-pressed'],
      ['Primary subtle', '--odk-color-primary-subtle'],
      ['Primary subtle hover', '--odk-color-primary-subtle-hover'],
      ['On primary', '--odk-color-on-primary'],
      ['Focus ring', '--odk-color-focus-ring'],
    ],
  },
  {
    name: 'Surfaces',
    tokens: [
      ['Background', '--odk-color-bg'],
      ['Surface', '--odk-color-surface'],
      ['Raised surface', '--odk-color-surface-raised'],
      ['Secondary surface', '--odk-color-surface-secondary'],
      ['Inverse surface', '--odk-color-surface-inverse'],
      ['Disabled background', '--odk-color-bg-disabled'],
    ],
  },
  {
    name: 'Borders',
    tokens: [
      ['Border', '--odk-color-border'],
      ['Divider', '--odk-color-divider'],
      ['Input border', '--odk-color-border-input'],
      ['Strong border', '--odk-color-border-strong'],
    ],
  },
  {
    name: 'Text',
    tokens: [
      ['Primary text', '--odk-color-text'],
      ['Secondary text', '--odk-color-text-secondary'],
      ['Muted text', '--odk-color-text-muted'],
      ['Placeholder text', '--odk-color-text-placeholder'],
      ['Disabled text', '--odk-color-text-disabled'],
      ['Inverse text', '--odk-color-text-inverse'],
    ],
  },
  {
    name: 'Status',
    tokens: [
      ['Success', '--odk-color-success'],
      ['Success text', '--odk-color-success-text'],
      ['Success subtle', '--odk-color-success-subtle'],
      ['Warning', '--odk-color-warning'],
      ['Warning text', '--odk-color-warning-text'],
      ['Warning subtle', '--odk-color-warning-subtle'],
      ['Danger', '--odk-color-danger'],
      ['Danger text', '--odk-color-danger-text'],
      ['Danger subtle', '--odk-color-danger-subtle'],
      ['Info', '--odk-color-info'],
      ['Info text', '--odk-color-info-text'],
      ['Info subtle', '--odk-color-info-subtle'],
    ],
  },
];

export default {
  title: 'Foundations/Colors',
};

export const Palette = () => {
  const container = document.createElement('div');

  container.innerHTML = `
    <div style="font-family: Arial, sans-serif; max-width: 1000px;">
      <h1>Color tokens</h1>
      <p>Semantic color tokens derived from ODK Central's original Sass variables.</p>
      ${colors.map(group => `
        <section style="margin: 32px 0;">
          <h2>${group.name}</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 16px;">
            ${group.tokens.map(([name, token]) => `
              <div>
                <div style="height: 90px; background: var(${token}, transparent); border: 1px solid #ddd; border-radius: 6px;"></div>
                <strong style="display: block; margin-top: 8px;">${name}</strong>
                <code style="font-size: 12px;">${token}</code>
              </div>
            `).join('')}
          </div>
        </section>
      `).join('')}
    </div>
  `;

  return container;
};