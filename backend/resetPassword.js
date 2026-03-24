const bcrypt = require('bcryptjs');
const db = require('./config/db');

async function fixPassword() {
  try {
    console.log('Generating hash for 123456...');
    const hash = await bcrypt.hash('123456', 10);
    console.log('Hash generated:', hash);
    const [result] = await db.query('UPDATE users SET password = ? WHERE email IN (?, ?)', [hash, 'pahal06@gmail.com', 'pahal@gmail.com']);
    console.log(`Password reset inside MySQL for both emails! Affected rows: ${result.affectedRows}`);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    process.exit(0);
  }
}

fixPassword();
