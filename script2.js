const fs = require('fs');
const html = fs.readFileSync('extracted_092/index.html', 'utf8');
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) { console.log('no style found'); process.exit(1); }
const css = styleMatch[1];

let heroToTimeline = '';
const match = css.match(/\/\* Hero \*\/([\s\S]*?)\/\* Timeline \*\//);
if (match) {
  heroToTimeline = match[1];
}

const buttons = css.match(/\.animal-btn[\s\S]*?(?=\n\n\.)/g) || [];
const marquee = css.match(/\/\* Marquee \*\/([\s\S]*?)\/\* Services \*\//);

fs.writeFileSync('extracted_styles.css', heroToTimeline + '\n' + buttons.join('\n') + '\n' + (marquee ? marquee[1] : ''));
console.log('wrote extracted_styles.css');
