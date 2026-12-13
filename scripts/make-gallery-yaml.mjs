import fs from 'node:fs';
import path from 'node:path';

const groups = [
  { group: 'Inside the Villa', category: 'villa', count: 12, prefix: 'inside' },
  { group: 'The Grounds', category: 'villa', count: 11, prefix: 'grounds' },
  { group: 'The View', category: 'villa', count: 7, prefix: 'view' },
  { group: 'Nearby Rumassala', category: 'villa', count: 3, prefix: 'nearby' },
  { group: 'Tourism', category: 'tourism', count: 8, prefix: 'tourism' },
  { group: 'Construction', category: 'construction', count: 8, prefix: 'construction' },
];

const outDir = path.resolve('src/content/gallery');
fs.mkdirSync(outDir, { recursive: true });

let order = 0;
for (const g of groups) {
  for (let i = 1; i <= g.count; i++) {
    order++;
    const id = `${g.prefix}-${String(i).padStart(2, '0')}`;
    const yml = `group: "${g.group}"
category: ${g.category}
order: ${order}
image:
  src: "/uploads/gallery/${id}.jpg"
  alt: "${g.group} photo ${i}"
`;
    fs.writeFileSync(path.join(outDir, `${id}.yml`), yml);
  }
}
console.log('Gallery yaml files written.');
