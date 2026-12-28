const http = require('http');

const services = ['AuthService', 'PaymentService', 'OrderService', 'InventoryService', 'NotificationService'];
const levels = ['INFO', 'INFO', 'INFO', 'WARN', 'ERROR']; // Weighted towards INFO

function generateRandomLog() {
    const service = services[Math.floor(Math.random() * services.length)];
    const level = levels[Math.floor(Math.random() * levels.length)];
    const messages = {
        'INFO': ['User logged in successfully', 'Health check passed', 'Cache refreshed'],
        'WARN': ['High memory usage detected', 'Slow database query', 'Rate limit approaching'],
        'ERROR': ['Database connection timeout', 'Invalid JWT token', 'Payment gateway failed', 'Null pointer exception']
    };
    const msg = messages[level][Math.floor(Math.random() * messages[level].length)];
    const time = new Date().toISOString().replace('T', ' ').substring(0, 19);
    
    return `${time} [${level}] [${service}] ${msg}`;
}

async function sendLog(rawText) {
    return new Promise((resolve) => {
        const data = JSON.stringify({ rawText });
        const options = {
            hostname: 'localhost',
            port: 8081,
            path: '/api/logs',
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': data.length }
        };
        const req = http.request(options, () => resolve());
        req.on('error', () => resolve()); // Ignore errors for speed
        req.write(data);
        req.end();
    });
}

async function floodLogs(count) {
    console.log(`🚀 Generating ${count} realistic logs...`);
    const promises = [];
    for (let i = 0; i < count; i++) {
        promises.push(sendLog(generateRandomLog()));
    }
    await Promise.all(promises);
    console.log(`✅ Successfully queued ${count} logs! Check your dashboard in 5 seconds.`);
}

// Generate 200 logs by default
floodLogs(process.argv[2] ? parseInt(process.argv[2]) : 200);