import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const INPUT_DIR = './photos'; // Ganti sesuai folder foto Anda
const MAX_WIDTH = 1000; // Cukup untuk polaroid & modal (hemat ukuran file)
const QUALITY = 80; // Kualitas optimal (75-85)

async function convertFolder(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      await convertFolder(fullPath);
      continue;
    }

    if (/\.(jpe?g|png)$/i.test(file)) {
      const outPath = fullPath.replace(/\.(jpe?g|png)$/i, '.webp');

      await sharp(fullPath)
        .rotate() // Menjaga orientasi foto HP (EXIF) agar tidak miring
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(outPath);

      const oldSize = (stat.size / 1024).toFixed(1);
      const newSize = (fs.statSync(outPath).size / 1024).toFixed(1);
      console.log(`✅ ${file} (${oldSize} KB) -> ${path.basename(outPath)} (${newSize} KB)`);

      // Hapus file asli jika sudah yakin (opsional, hapus tanda // di bawah)
      // fs.unlinkSync(fullPath);
    }
  }
}

convertFolder(INPUT_DIR);