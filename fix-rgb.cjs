const fs = require('fs');
let css = fs.readFileSync('src/App.css', 'utf8');

css = css.replace(/rgba\(6,\s*182,\s*212,/g, 'rgba(var(--accent-rgb),');
css = css.replace(/rgba\(16,\s*185,\s*129,/g, 'rgba(var(--success-rgb),');
css = css.replace(/rgba\(245,\s*158,\s*11,/g, 'rgba(var(--warning-rgb),');
css = css.replace(/rgba\(239,\s*68,\s*68,/g, 'rgba(var(--danger-rgb),');
css = css.replace(/rgba\(59,\s*130,\s*246,/g, 'rgba(var(--info-rgb),');

fs.writeFileSync('src/App.css', css);
console.log('Done replacing rgba values in App.css');
