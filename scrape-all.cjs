const https = require('https');
const fs = require('fs');

const urls = [
  'https://twenty.com/pricing',
  'https://twenty.com/customers',
  'https://twenty.com/partners',
  'https://twenty.com/why-twenty'
];

function scrapeUrl(url, filename) {
  const data = JSON.stringify({
    url: url,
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
      fs.writeFileSync(filename, body);
      console.log(`Scraped ${url} to ${filename}`);
    });
  });

  req.on('error', (e) => {
    console.error(`Error scraping ${url}:`, e);
  });

  req.write(data);
  req.end();
}

urls.forEach((url, index) => {
  const filename = `scrape-${url.split('/').pop()}.json`;
  scrapeUrl(url, filename);
});
