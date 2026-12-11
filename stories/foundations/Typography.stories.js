
const samples = [
  ['Display / 32px', 'var(--odk-font-size-3xl)', 'Page title example'],
  ['Heading 1 / 24px', 'var(--odk-font-size-2xl)', 'Section heading'],
  ['Heading 2 / 20px', 'var(--odk-font-size-xl)', 'Subsection heading'],
  ['Heading 3 / 18px', 'var(--odk-font-size-lg)', 'Smaller heading'],
  ['Body / 16px', 'var(--odk-font-size-md)', 'The quick brown fox jumps over the lazy dog.'],
  ['Small / 14px', 'var(--odk-font-size-sm)', 'Supporting text and secondary information.'],
  ['Caption / 12px', 'var(--odk-font-size-xs)', 'Labels, captions and helper text.'],
];

export default {
  title: 'Foundations/Typography',
};

export const TypeScale = () => {
  const container = document.createElement('div');

  container.innerHTML = `
    <div style="font-family: var(--odk-font-family-sans); color: var(--odk-color-text); max-width: 850px;">
      <h1>Typography</h1>
      <p style="line-height: var(--odk-line-height-normal);">
        Type scale and text styles used across the ODK design system.
      </p>
      ${samples.map(([label, size, sample]) => `
        <section style="padding: 20px 0; border-bottom: 1px solid var(--odk-color-border);">
          <div style="font-size: 12px; color: var(--odk-color-text-muted); margin-bottom: 8px;">${label}</div>
          <div style="font-size: ${size}; line-height: var(--odk-line-height-normal);">${sample}</div>
        </section>
      `).join('')}
    </div>
  `;

  return container;
};

