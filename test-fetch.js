const https = require('https');
https.get('https://www.indiamsmeconclave.org/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const urls = [];
    const regex = /<img[^>]+src="([^">]+)"/g;
    let match;
    while ((match = regex.exec(data)) !== null) {
      if (match[1].includes('uploads/2025/05') || match[1].includes('uploads/2025/03')) {
        urls.push(match[1]);
      }
    }
    const unique = [...new Set(urls)].filter(u => u.endsWith('.png') && !u.includes('-150x') && !u.includes('-300x'));
    console.log(JSON.stringify(unique, null, 2));
  });
});
