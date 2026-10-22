import fs from "fs";
import path from "path";
import sharp from "sharp";

const root = "public/images";
const skip = new Set(["logo.png", "logo2.png", "hero.png"]);

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]
  );

// 1) hero -> light webp
await sharp(path.join(root, "hero.png"))
  .resize({ width: 1600, withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(path.join(root, "hero.webp"));
console.log("hero.webp created");

// 2) everything else: max 900px wide, smaller files
for (const f of walk(root)) {
  const name = path.basename(f);
  const ext = path.extname(f).toLowerCase();
  if (skip.has(name) || ![".jpg", ".jpeg", ".png"].includes(ext)) continue;
  const before = fs.statSync(f).size;
  if (before < 150 * 1024) continue;
  const buf = await sharp(f)
    .rotate()
    .resize({ width: 900, withoutEnlargement: true })
    .toFormat(
      ext === ".png" ? "png" : "jpeg",
      ext === ".png" ? { compressionLevel: 9 } : { quality: 78, mozjpeg: true }
    )
    .toBuffer();
  if (buf.length < before) {
    fs.writeFileSync(f, buf);
    console.log(name, Math.round(before / 1024) + "KB ->", Math.round(buf.length / 1024) + "KB");
  }
}