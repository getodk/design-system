
const samples = [
  ['Page heading', '30px', 'h1', 'Page title example'],
  ['Section heading', '24px', 'h2', 'Section heading'],
  ['Subsection heading', '20px', 'h3', 'Subsection heading'],
  ['Body text', '16px', 'p', 'The quick brown fox jumps over the lazy dog.'],
  ['Button text', '14px', 'button', 'Save changes'],
  ['Table heading', '12px', 'small', 'TABLE HEADING'],
  ['Small text', '11px', 'small', 'Supporting information and metadata'],
];

export default {
  title: 'Foundations/Typography',
};

export const TypeScale = () => {
  const container = document.createElement('div');
  container.innerHTML = `
    <div style="max-width:850px">
      <h1>Central typography</h1>
      <p>Examples of typography values found in Central's application styles.</p>
      ${samples.map(([label, size, tag, sample]) => `
        <section style="padding:20px 0;border-bottom:1px solid #ddd">
          <small style="color:#777">${label} · ${size}</small>
          <div style="font-size:${size};margin-top:8px">${sample}</div>
        </section>
      `).join('')}
    </div>
  `;
  return container;
};
