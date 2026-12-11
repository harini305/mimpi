// Makes web copies (WebP) of the original Mimpi photos. Originals in docs/ are never modified.
import sharp from 'sharp';
import { mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const SRC = 'docs/source-audit/original-assets/images';
const OUT = 'public/images';
mkdirSync(OUT, { recursive: true });

// name: [source file, widths]
const HERO = [1920, 1440, 900];
const MID = [1400, 800];
const SMALL = [900, 600];
const INSET = [600]; // springs inset photos (shown small)
const list = {
  'hero-menjangan-pool': ['2019_01_Beach-Pool-Sunset.jpg', HERO],
  'hero-tulamben-sunrise': ['2023_06_Copy-of-AJI01092.jpg', HERO],
  'hero-menjangan-spring': ['2025_05_hot-spring-bali-sunset.jpg', HERO],
  'hero-tulamben-wreck': ['2023_05_Tulamben-Open-Water-Learn-Stay-Package.jpg', HERO],
  'coast-menjangan-lagoon': ['2019_01_Lagoon-Daytime.jpg', MID],
  'coast-menjangan-drone': ['2019_01_Resort-Beach-Drone.jpg', MID],
  'coast-tulamben-pool': ['2023_06_AJI01157-1.jpg', MID],
  'coast-tulamben-garden': ['2023_06_Copy-of-AJI01114.jpg', MID],
  'room-m-patio': ['2019_01_Patio-Room-Double-Bed.jpg', MID],
  'room-m-courtyard': ['2019_01_Courtyard-Villa-Hot-Pool.jpg', MID],
  'room-m-pool': ['2019_01_Courtyard-Villa-With-Pool-Bale-1.jpg', MID],
  'room-m-grand': ['2019_01_Grand-Courtyard-Villa-Outside.jpg', MID],
  'room-t-patio': ['2023_06_AJI01255.jpg', MID],
  'room-t-garden': ['2023_06_AJI01360.jpg', MID],
  'room-t-ocean': ['2023_06_AJI01399.jpg', MID],
  'spring-pools': ['2025_05_Hot-Pool-Beach-Big-Guests.jpg', MID],
  'spring-villa': ['2019_01_Courtyard-Villa-Hot-Pool-1.jpg', INSET],
  'spa-bath': ['2025_05_Spa-Bath-Treatment.jpg', MID],
  'spa-jacuzzi': ['2025_05_Spa-Jacuzzi.jpg', INSET],
  'spa-tulamben': ['2023_05_spa-tulamben-balinesse-massage.jpg', MID],
  'spa-tulamben-hands': ['2023_06_Yoga-Hands.jpg', INSET],
  'dine-sunset-beach': ['2019_01_Restaurant-2.jpg', MID],
  'dine-sunset-dinner': ['2019_01_Sunset-Dinner-2.jpg', INSET],
  'dine-tunjung': ['2023_06_tunjung-restaurant.jpg', MID],
  'dine-floating': ['2019_01_Floating-Breakfast-1.jpg', MID],
  'dine-gili': ['2019_01_Gili-Putih-Picnic-Model.jpg', INSET],
  'dive-mandarin': ['2023_05_Lorenzo_20191109_182715__LOR7662-e1685523846284.jpg', MID],
  'dive-bumphead': ['2023_06_Lorenzo_20191112_063732__LOR8740.jpg', MID],
  'exp-kayak': ['2019_01_Kayak-2.jpg', MID],
  'exp-gili': ['2019_01_Gili-Putih-Picnic-Model.jpg', MID],
  'exp-park': ['2019_01_National-Park-1-1.jpg', MID],
  'exp-dolphins': ['2019_02_WhatsApp-Image-2019-02-26-at-5.09.47-PM-e1551172374269.jpeg', SMALL],
  'exp-snorkel': ['2023_05_Lorenzo_20191108_132935__LOR7179.jpg', MID],
  'exp-wedding-m': ['2019_01_Wedding-1.jpg', MID],
  'exp-retreats': ['2019_01_Yoga-Group.jpg', MID],
  'exp-lempuyang': ['2024_03_Lempuyang-Luhur-Temple-Bali.webp', SMALL],
  'exp-batur': ['2024_03_Mount-Batur-Bali-Indonesia.webp', SMALL],
  'exp-amed': ['2024_03_Amed-Beach-Bali-Mimpi-Resort.webp', SMALL],
  'exp-romantic': ['2023_05_romantic-dinner-tulamben-stay.jpg', MID],
  'exp-tea': ['2023_06_tulamben-afternoon-tea.jpg', MID],
  'exp-wedding-t': ['2023_06_tulamben-wedding-side1.jpg', MID],
  'exp-honeymoon': ['2023_05_love-tulamben-honeymoon.jpg', MID],
};

const report = [];
for (const [name, [file, widths]] of Object.entries(list)) {
  const src = path.join(SRC, file);
  if (!existsSync(src)) { report.push(`MISSING ${name} ${file}`); continue; }
  let meta; try { meta = await sharp(src).metadata(); } catch (e) { report.push(`BAD ${name} ${file} ${e.message}`); continue; }
  // Every target width gets a file (named by target), but nothing is ever upscaled.
  for (const w of widths) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    if (existsSync(out)) continue;
    await sharp(src).rotate().resize({ width: Math.min(w, meta.width), withoutEnlargement: true }).webp({ quality: 72, effort: 6 }).toFile(out);
  }
  report.push(`${name}: ${meta.width}x${meta.height} -> ${widths.join(',')}${meta.width < widths[0] ? ' (native ' + meta.width + ')' : ''}`);
}
console.log(report.join('\n'));
