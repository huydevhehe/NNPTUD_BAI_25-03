const { generateKeyPairSync } = require('crypto');
const fs = require('fs');
const path = require('path');

// tạo key RSA 2048
const { privateKey, publicKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'spki',
        format: 'pem',
    },
    privateKeyEncoding: {
        type: 'pkcs1',
        format: 'pem',
    },
});

// tạo folder keys nếu chưa có
const keysPath = path.join(__dirname, 'keys');

if (!fs.existsSync(keysPath)) {
    fs.mkdirSync(keysPath);
}

// ghi file
fs.writeFileSync(path.join(keysPath, 'private.pem'), privateKey);
fs.writeFileSync(path.join(keysPath, 'public.pem'), publicKey);

console.log('✅ Generated RSA keys successfully!');
console.log('📁 Location: /keys/private.pem & /keys/public.pem');