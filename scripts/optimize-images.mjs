import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "images", "optimized");

const ARTIFACT_IMAGES = [
  {
    src: "C:\\Users\\volde\\.gemini\\antigravity\\brain\\4219e1de-7dc1-4756-9ef0-53001729c2b8\\sydney_north_shore_modern_home_exterior_1797475795170.jpg",
    out: "exterior-north-shore",
    maxWidth: 1400,
  },
  {
    src: "C:\\Users\\volde\\.gemini\\antigravity\\brain\\4219e1de-7dc1-4756-9ef0-53001729c2b8\\australian_restored_slate_grey_tile_roof_1797475797727.jpg",
    out: "roof-restoration",
    maxWidth: 1400,
  },
  {
    src: "C:\\Users\\volde\\.gemini\\antigravity\\brain\\4219e1de-7dc1-4756-9ef0-53001729c2b8\\merbau_timber_deck_coastal_sydney_1797475814169.jpg",
    out: "timber-deck",
    maxWidth: 1400,
  },
];

const LOCAL_IMAGES = [
  {
    src: path.join(ROOT, "public/images/Gallery/roller.jpg"),
    out: "hero-roller",
    maxWidth: 1200,
  },
  {
    src: path.join(ROOT, "public/images/Gallery/project1.jpg"),
    out: "commercial-boardroom",
    maxWidth: 1200,
  },
  {
    src: path.join(ROOT, "public/images/Gallery/project2.jpg"),
    out: "commercial-office",
    maxWidth: 1200,
  },
  {
    src: path.join(ROOT, "public/images/Gallery/project3.jpg"),
    out: "interior-living",
    maxWidth: 1000,
  },
  {
    src: path.join(ROOT, "public/images/Gallery/project4.jpg"),
    out: "interior-stairwell",
    maxWidth: 1000,
  },
  {
    src: path.join(ROOT, "public/images/Gallery/project5.jpg"),
    out: "interior-kitchen",
    maxWidth: 1000,
  },
  {
    src: path.join(ROOT, "public/images/Gallery/project6.jpg"),
    out: "ba-hallway-combined",
    maxWidth: 1200,
  },
  {
    src: path.join(ROOT, "public/images/Logos/Logo-V4.png"),
    out: "logo-v4",
    maxWidth: 461,
    isLogo: true,
  },
];

async function writeVariants(input, outName, maxWidth, isLogo = false) {
  const baseWebp = path.join(OUT_DIR, `${outName}.webp`);
  const baseAvif = path.join(OUT_DIR, `${outName}.avif`);

  const pipeline = sharp(input).resize({
    width: maxWidth,
    withoutEnlargement: true,
  });

  if (isLogo) {
    await pipeline.clone().webp({ quality: 92, alphaQuality: 95 }).toFile(baseWebp);
    await pipeline.clone().avif({ quality: 75 }).toFile(baseAvif);
  } else {
    await pipeline.clone().webp({ quality: 82, effort: 5 }).toFile(baseWebp);
    await pipeline.clone().avif({ quality: 62, effort: 4 }).toFile(baseAvif);
  }

  const wSize = Math.round(fs.statSync(baseWebp).size / 1024);
  const aSize = Math.round(fs.statSync(baseAvif).size / 1024);
  console.log(`✓ ${outName}: ${wSize}KB webp | ${aSize}KB avif`);
}

async function splitBeforeAfter() {
  const source = path.join(ROOT, "public/images/Gallery/project6.jpg");
  const meta = await sharp(source).metadata();
  const h = meta.height || 602;
  // White divider columns in project6.jpg are x=545..558; top 82px contains baked-in labels.
  // Cropping both panels to identical 441px width aligns doorway & wainscoting seamlessly.
  const cropTop = 82;
  const cropHeight = h - cropTop;
  const panelWidth = 441;

  const beforeBuf = await sharp(source)
    .extract({ left: 50, top: cropTop, width: panelWidth, height: cropHeight })
    .toBuffer();
  const afterBuf = await sharp(source)
    .extract({ left: 559, top: cropTop, width: panelWidth, height: cropHeight })
    .toBuffer();

  await writeVariants(beforeBuf, "ba-hallway-before", 900);
  await writeVariants(afterBuf, "ba-hallway-after", 900);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const item of LOCAL_IMAGES) {
    if (!fs.existsSync(item.src)) {
      console.warn(`! Missing local image: ${item.src}`);
      continue;
    }
    await writeVariants(item.src, item.out, item.maxWidth, item.isLogo);
  }

  for (const item of ARTIFACT_IMAGES) {
    if (!fs.existsSync(item.src)) {
      console.warn(`! Missing generated image: ${item.src} (skipping)`);
      continue;
    }
    await writeVariants(item.src, item.out, item.maxWidth, false);
  }

  await splitBeforeAfter();
  console.log("All optimized images written to public/images/optimized/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
