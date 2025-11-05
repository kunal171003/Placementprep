const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envPath = path.join(__dirname, '..', '.env');

function ensureEnvFile() {
  if (!fs.existsSync(envPath)) {
    fs.writeFileSync(envPath, '', 'utf8');
  }
}

function hasJwtSecret(content) {
  return /^\s*JWT_SECRET\s*=\s*/m.test(content);
}

function setJwtSecret() {
  ensureEnvFile();
  let env = fs.readFileSync(envPath, 'utf8');
  if (hasJwtSecret(env)) {
    // Already set; do nothing (avoid exposing/rotating silently)
    return false;
  }
  const secret = crypto.randomBytes(48).toString('hex');
  const line = `JWT_SECRET=${secret}`;
  env = env.trim().length ? env + '\n' + line + '\n' : line + '\n';
  fs.writeFileSync(envPath, env, 'utf8');
  return true;
}

const changed = setJwtSecret();
if (changed) {
  console.log('JWT_SECRET has been set in .env');
} else {
  console.log('JWT_SECRET already exists in .env');
}
