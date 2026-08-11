const fs = require('fs');
const path = require('path');

function searchGsap(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      searchGsap(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('gsap') || content.includes('ScrollTrigger')) {
        console.log(fullPath);
      }
    }
  }
}

searchGsap(path.join(__dirname, 'src'));
