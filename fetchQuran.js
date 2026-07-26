import fs from 'fs';
import https from 'https';

const startSurah = 92;
const endSurah = 114;

const agent = new https.Agent({
  rejectUnauthorized: false
});

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { agent }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function fetchQuranData() {
  const result = [];
  
  for (let i = startSurah; i <= endSurah; i++) {
    console.log(`Fetching Surah ${i}...`);
    try {
      const json = await fetchJson(`https://equran.id/api/v2/surat/${i}`);
      
      if (json.code === 200) {
        const data = json.data;
        
        let id = data.namaLatin.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        
        const idMap = {
          114: "an-naas", 113: "al-falaq", 112: "al-ikhlas", 111: "al-lahab", 110: "an-nasr",
          109: "al-kafirun", 108: "al-kautsar", 107: "al-maun", 106: "quraisy", 105: "al-fil",
          104: "al-humazah", 103: "al-ashr", 102: "at-takatsur", 101: "al-qariah", 100: "al-adiyat",
          99: "az-zalzalah", 98: "al-bayyinah", 97: "al-qadr", 96: "al-alaq", 95: "at-tiin",
          94: "asy-syarh", 93: "adh-dhuha", 92: "al-lail"
        };
        if (idMap[i]) id = idMap[i];

        const formattedSurah = {
          id: id,
          nomor: data.nomor,
          nama: data.namaLatin,
          namaArab: data.nama,
          arti: data.arti,
          jumlahAyat: data.jumlahAyat,
          kategori: data.tempatTurun === 'Mekah' ? 'Makkiyah' : 'Madaniyah',
          deskripsi: data.deskripsi.replace(/<[^>]+>/g, ''),
          audioFull: data.audioFull["05"],
          ayat: data.ayat.map(a => ({
            nomor: a.nomorAyat,
            arab: a.teksArab,
            latin: a.teksLatin,
            terjemah: a.teksIndonesia,
            audio: a.audio["05"]
          }))
        };
        
        result.push(formattedSurah);
      }
    } catch (e) {
      console.error(`Error fetching surah ${i}:`, e);
    }
    
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  result.sort((a, b) => b.nomor - a.nomor);
  const fileContent = `export const quranData = ${JSON.stringify(result, null, 2)};\n`;
  fs.writeFileSync('src/data/quranData.js', fileContent);
  console.log('Successfully saved to src/data/quranData.js');
}

fetchQuranData();
