const fs = require('fs'); let c = fs.readFileSync('recovered_SanctuaryView.tsx', 'utf8'); if(c.startsWith('"')) c = c.slice(1); if(c.endsWith('"')) c = c.slice(0, -1); c = c.replace(/\\\\n/g, '
').replace(/\\\\"/g, '"').replace(/\\\\'/g, '); fs.writeFileSync('src/components/views/SanctuaryView.tsx', c);
