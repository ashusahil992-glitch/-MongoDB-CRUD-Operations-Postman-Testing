const http = require('http');

const postData = JSON.stringify({
    name: 'Sample Item',
    quantity: 10,
    description: 'This is a test item created via script'
});

const postOptions = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/items',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
    }
};

const getOptions = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/items',
    method: 'GET'
};

const makeRequest = (options, data = null) => {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(body) }));
        });
        req.on('error', (e) => reject(e));
        if (data) req.write(data);
        req.end();
    });
};

async function runTest() {
    try {
        console.log('--- Creating Item ---');
        const postRes = await makeRequest(postOptions, postData);
        console.log('Status:', postRes.statusCode);
        console.log('Body:', JSON.stringify(postRes.body, null, 2));

        console.log('\n--- Getting All Items ---');
        const getRes = await makeRequest(getOptions);
        console.log('Status:', getRes.statusCode);
        console.log('Body:', JSON.stringify(getRes.body, null, 2));
    } catch (err) {
        console.error('Error:', err.message);
        console.log('\nNote: Make sure your MongoDB is running!');
    }
}

runTest();
