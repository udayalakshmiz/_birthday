/**
 * =========================================================================
 *  AUTOMATIC LOCAL ASSET LOADER (Vite import.meta.glob)
 *  When you drop your real files into:
 *    - src/assets/photos/
 *    - src/assets/stickers/
 *    - src/assets/music/
 *  Vite automatically bundles them—AND if those folders are still empty,
 *  the website shows clean styled placeholders with ZERO broken-image errors
 *  or console 404 warnings!
 * =========================================================================
 */

const photoModules = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

const stickerModules = import.meta.glob('../assets/stickers/*.{png,webp,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

const musicModules = import.meta.glob('../assets/music/*.{mp3,m4a,ogg,wav,MP3,M4A,OGG,WAV}', {
  eager: true,
  import: 'default',
});

function buildLookup(modules) {
  const map = {};
  Object.entries(modules).forEach(([path, url]) => {
    const fileName = path.split('/').pop();
    if (fileName) {
      map[fileName] = url;
      map[fileName.toLowerCase()] = url;
    }
  });
  return map;
}

const photosMap = buildLookup(photoModules);
const stickersMap = buildLookup(stickerModules);
const musicMap = buildLookup(musicModules);

/** Resolve a photo filename (e.g. 'photo-01.jpg') or return null if not added yet. */
export function resolvePhoto(fileName) {
  if (!fileName) return null;
  if (/^(https?:)?\/\//.test(fileName) || fileName.startsWith('/')) return fileName;
  return photosMap[fileName] || photosMap[fileName.toLowerCase()] || null;
}

/** Resolve a sticker PNG filename (e.g. 'sticker-1.png') or return null if not added yet. */
export function resolveSticker(fileName) {
  if (!fileName) return null;
  if (/^(https?:)?\/\//.test(fileName) || fileName.startsWith('/')) return fileName;
  return stickersMap[fileName] || stickersMap[fileName.toLowerCase()] || null;
}

/** Resolve a music filename (e.g. 'song.mp3') or return null if not added yet. */
export function resolveMusic(fileName, directUrl = '') {
  if (directUrl) return directUrl;
  if (fileName) {
    if (/^(https?:)?\/\//.test(fileName) || fileName.startsWith('/')) return fileName;
    return musicMap[fileName] || musicMap[fileName.toLowerCase()] || null;
  }
  return null;
}
