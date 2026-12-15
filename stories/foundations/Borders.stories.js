
const radii = [
  ['Small element', '2px'],
  ['Button / modal', '6px'],
  ['Pill', '9999px'],
  ['Square', '0'],
];

export default {
  title: 'Foundations/Borders',
};

export const RadiusScale = () => {
  const container = document.createElement('div');
  container.innerHTML = `
    <div style="max-width:850px">
      <h1>Central borders and radii</h1>
      <p>Corner radius values found in Central's application styles.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:24px">
        ${radii.map(([name, value]) => `
          <div>
            <div style="height:90px;background:#e5f2f5;border:2px solid #0A80A3;border-radius:${value}"></div>
            <strong style="display:block;margin-top:10px">${name}</strong>
            <code>${value}</code>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  return container;
};
