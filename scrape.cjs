const https = require('https');

const data = JSON.stringify({
  url: 'https://twenty.com',
  formats: ['markdown']
});

const options = {
  hostname: 'api.firecrawl.dev',
  path: '/v1/scrape',
  method: 'POST',
  headers: {
    'Authorization': 'Bearer fc-3b5a70a555734d06b52335b283070475',
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => {
    const fs = require('fs');
    fs.writeFileSync('twenty-scrape.json', body);
    console.log('Scraped successfully');
  });
});

req.on('error', (e) => {
  console.error(e);
});

req.write(data);
req.end();
