import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const root = path.resolve('public/images')

async function writePhoneJpeg(src, dest, { width = 1080, quality = 92 } = {}) {
  await sharp(src)
    .rotate()
    .resize({ width, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
    .jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(dest)
  const m = await sharp(dest).metadata()
  const kb = Math.round(fs.statSync(dest).size / 1024)
  console.log('wrote', path.basename(dest), `${m.width}x${m.height}`, `${kb}KB`)
}

async function writeWideJpeg(src, dest, { width = 1600, quality = 90 } = {}) {
  const tmp = `${dest}.tmp`
  await sharp(src)
    .rotate()
    .resize({ width, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
    .jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(tmp)
  fs.renameSync(tmp, dest)
  const m = await sharp(dest).metadata()
  const kb = Math.round(fs.statSync(dest).size / 1024)
  console.log('wrote', path.basename(dest), `${m.width}x${m.height}`, `${kb}KB`)
}

await writePhoneJpeg(
  path.join(root, 'v2/ovrmaps/field-map-clean.png'),
  path.join(root, 'v2/ovrmaps/product-field-map.jpg'),
)

await writePhoneJpeg(
  path.join(root, 'v2/ovrmaps/field-inspector.png'),
  path.join(root, 'v2/ovrmaps/field-inspector.jpg'),
)

await writePhoneJpeg(
  path.join(root, 'v2/ovrmaps/field-search.png'),
  path.join(root, 'v2/ovrmaps/field-search.jpg'),
)

await writePhoneJpeg(
  path.join(root, 'v2/ovrmaps/field-add-marker.webp'),
  path.join(root, 'v2/ovrmaps/field-add-marker.jpg'),
  { width: 680, quality: 92 },
)

await writeWideJpeg(
  path.join(root, 'v2/ovrmaps/living-outdoor.jpg'),
  path.join(root, 'v2/ovrmaps/living-outdoor.jpg'),
)

await writeWideJpeg(
  path.join(root, 'v2/ovrmaps/living-satellite.jpg'),
  path.join(root, 'v2/ovrmaps/living-satellite.jpg'),
)

{
  const src = path.join(root, 'v2/ovrmaps/working/app-ia-whiteboard.jpg')
  const tmp = `${src}.tmp`
  await sharp(src)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .sharpen({ sigma: 0.6 })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(tmp)
  fs.renameSync(tmp, src)
  console.log('rewrote whiteboard')
}

for (const name of ['screen-capture', 'screen-home', 'screen-layers', 'screen-journal', 'screen-map']) {
  const src = path.join(root, `wyldtracks/${name}.jpg`)
  const dest = path.join(root, `wyldtracks/${name}.png`)
  await sharp(src).png({ compressionLevel: 9 }).toFile(dest)
  const m = await sharp(dest).metadata()
  console.log('png', name, `${m.width}x${m.height}`)
}

await writeWideJpeg(
  'E:/clientProjects/wildtracks/docs/audits/screenshots/add-observation-authenticated.png',
  path.join(root, 'wyldtracks/screen-capture-desktop.jpg'),
  { width: 1440, quality: 90 },
)

await writeWideJpeg(
  path.join(root, 'wyldtracks/screen-journal-desktop.jpg'),
  path.join(root, 'wyldtracks/screen-journal-desktop.jpg'),
  { width: 1400, quality: 90 },
)

{
  const src = path.join(root, 'v2/wyldtracks-field.jpg')
  const tmp = `${src}.tmp`
  await sharp(src)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .sharpen({ sigma: 0.5 })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(tmp)
  fs.renameSync(tmp, src)
  console.log('rewrote wyldtracks hero')
}

console.log('done')
