
const steps = [
  ['0', '--odk-space-0'],
  ['1', '--odk-space-1'],
  ['2', '--odk-space-2'],
  ['3', '--odk-space-3'],
  ['4', '--odk-space-4'],
  ['5', '--odk-space-5'],
  ['6', '--odk-space-6'],
  ['8', '--odk-space-8'],
  ['10', '--odk-space-10'],
  ['12', '--odk-space-12'],
  ['16', '--odk-space-16'],
  ['20', '--odk-space-20'],
];

export default {
  title: 'Foundations/Spacing',
};

export const Scale = () => {
  const container = document.createElement('div');

  container.innerHTML = `
    <div style="font-family: var(--odk-font-family-sans); color: var(--odk-color-text); max-width: 850px;">
      <h1>Spacing scale</h1>
      <p>Consistent spacing tokens for layout, padding and component gaps.</p>
      ${steps.map(([step, token]) => `
        <div style="display: grid; grid-template-columns: 90px 1fr 100px; align-items: center; gap: 16px; margin: 16px 0;">
          <code>${token}</code>
          <div style="height: 24px; width: var(${token}); min-width: ${step === '0' ? '0' : '2px'}; background: var(--odk-color-primary); border-radius: 2px;"></div>
          <span style="font-size: 13px; color: var(--odk-color-text-muted);">${step} × 4px</span>
        </div>
      `).join('')}
    </div>
  `;

  return container;
};
