import fs from 'fs';
import https from 'https';

// Because quranData.js exports a const, we can parse it by stripping the 'export const quranData = ' part.
const quranDataPath = './src/data/quranData.js';
let content = fs.readFileSync(quranDataPath, 'utf8');

const prefix = 'export const quranData = ';
const jsonStr = content.substring(content.indexOf(prefix) + prefix.length).trim().replace(/;$/, '');
let quranData = JSON.parse(jsonStr);

function fetchJuzAmmaTranslation(suratNomor) {
  return new Promise((resolve, reject) => {
    https.get({
      host: 'al-quran-8d642.firebaseio.com',
      path: `/surat/${suratNomor}.json`,
      rejectUnauthorized: false
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch(e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function updateTranslations() {
  for (let surah of quranData) {
    console.log(`Updating Surah ${surah.nomor}...`);
    try {
      const oldTranslations = await fetchJuzAmmaTranslation(surah.nomor);
      for (let i = 0; i < surah.ayat.length; i++) {
        // Replace with the classic translation
        if (oldTranslations[i] && oldTranslations[i].id) {
          // Remove HTML tags if any (like <strong>) just in case, though usually only 'tr' has them.
          let cleanText = oldTranslations[i].id.replace(/<[^>]+>/g, '');
          surah.ayat[i].terjemah = cleanText;
        }
      }
    } catch (e) {
      console.error(`Failed to update Surah ${surah.nomor}:`, e.message);
    }
  }

  // Write back
  const newContent = `export const quranData = ${JSON.stringify(quranData, null, 2)};\n`;
  fs.writeFileSync(quranDataPath, newContent, 'utf8');
  console.log('✅ Updated all translations to classic Juz Amma version!');
}

updateTranslations();
