const fs = require('fs');
const html = fs.readFileSync('extracted_092/index.html', 'utf8');
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) { console.log('no style found'); process.exit(1); }
const css = styleMatch[1];
const targetClasses = ['.hero', '.hero-grid', '.hero-copy', '.hero-eyebrow', '.hero-description', '.hero-actions', '.animal-btn', '.trust-row', '.avatar-stack', '.trust-copy', '.hero-visual', '.pet-portrait', '.floating-card', '.orbit-badge', '.shape', '.trust-marquee', '.marquee-track', '.marquee-item', '.services', '.bento-grid', '.service-card', '.service-icon', '.service-number', '.card-link', '.dog-cutout', '.coral-card'];

let output = '';
targetClasses.forEach(cls => {
  const regex = new RegExp('\\' + cls + '\\s*{[\\s\\S]*?}', 'g');
  const matches = css.match(regex);
  if (matches) output += matches.join('\n\n') + '\n\n';
});
// also grab responsive rules containing these classes?
// Let's just grab the whole block of CSS between /* Hero */ and /* Marquee */ etc.
