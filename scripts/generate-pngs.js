import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const outDir = path.resolve('public/assets');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (-(c & 1) & 0xedb88320);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const crc = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crc, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createPng(width, height, getPixel) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // 8 bit
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const ihdrChunk = makeChunk('IHDR', ihdr);

  const raw = Buffer.alloc(height * (1 + width * 4));
  let offset = 0;
  for (let y = 0; y < height; y++) {
    raw[offset++] = 0; // Filter none
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = getPixel(x, y, width, height);
      raw[offset++] = r;
      raw[offset++] = g;
      raw[offset++] = b;
      raw[offset++] = a;
    }
  }

  const idatData = zlib.deflateSync(raw, { level: 6 });
  const idatChunk = makeChunk('IDAT', idatData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));
  return Buffer.concat([sig, ihdrChunk, idatChunk, iendChunk]);
}

// Generate stylized character PNG: Cyber suit silhouette, glowing visor, armor plates
function generateCharacterPng(themeColor, role, isFlying) {
  const width = 360;
  const height = 540;
  const [tr, tg, tb] = themeColor;

  return createPng(width, height, (x, y, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    const dx = x - cx;

    // Outer cyber wings / aura if flying
    if (isFlying) {
      const wingDist = Math.hypot(dx * 0.7, y - 320);
      if (wingDist > 100 && wingDist < 160 && (Math.abs(dx) > 60)) {
        const alpha = Math.floor((1 - (wingDist - 100) / 60) * 140);
        return [tr, tg, tb, alpha];
      }
    }

    // Head (ellipse around (cx, 160))
    const headDist = Math.hypot(dx / 40, (y - 150) / 50);
    if (headDist <= 1) {
      // Visor / eyes line
      if (y >= 140 && y <= 155 && Math.abs(dx) <= 30) {
        return [220, 245, 255, 255]; // Bright glowing visor
      }
      // Hair / Helmet
      if (y < 140) {
        return [Math.floor(tr * 0.4), Math.floor(tg * 0.4), Math.floor(tb * 0.4), 255];
      }
      return [240, 215, 205, 255]; // Face skin tone
    }

    // Neck
    if (y >= 195 && y <= 220 && Math.abs(dx) <= 18) {
      return [20, 30, 45, 255];
    }

    // Torso Armor (y: 220 to 420)
    if (y >= 220 && y <= 420) {
      const torsoWidth = 45 + (y - 220) * 0.15;
      if (Math.abs(dx) <= torsoWidth) {
        // Glowing chest core reactor
        const coreDist = Math.hypot(dx, y - 280);
        if (coreDist <= 16) {
          return [255, 255, 255, 255];
        }
        if (coreDist <= 24) {
          return [tr, tg, tb, 255];
        }
        // Armor plates pattern
        if (Math.abs(dx) <= 6 || Math.abs(y - 320) <= 3 || Math.abs(y - 370) <= 3) {
          return [tr, tg, tb, 255];
        }
        return [15, 23, 42, 255]; // Dark slate sci-fi suit
      }

      // Shoulders & Arms
      const shoulderY = y - 240;
      if (shoulderY >= 0 && shoulderY <= 150) {
        const armLeft = Math.abs(x - (cx - torsoWidth - 15));
        const armRight = Math.abs(x - (cx + torsoWidth + 15));
        if (armLeft <= 18 || armRight <= 18) {
          return [30, 41, 59, 255];
        }
      }
    }

    // Legs (y: 420 to 520)
    if (y > 420 && y <= 510) {
      if ((Math.abs(dx - 30) <= 22) || (Math.abs(dx + 30) <= 22)) {
        if (y > 490) {
          // Thrusters / boots glow
          return [tr, tg, tb, 255];
        }
        return [15, 23, 42, 255];
      }
    }

    // Transparent outside character
    return [0, 0, 0, 0];
  });
}

// Generate background PNG with futuristic cyber aesthetic
function generateBackgroundPng(bgType) {
  const width = 640;
  const height = 360;

  return createPng(width, height, (x, y, w, h) => {
    const nx = x / w;
    const ny = y / h;

    if (bgType === 'kelas') {
      // Classroom with futuristic blue-indigo gradient & holographic board
      if (nx >= 0.25 && nx <= 0.75 && ny >= 0.15 && ny <= 0.6) {
        // Holographic blackboard area
        const border = (nx <= 0.26 || nx >= 0.74 || ny <= 0.16 || ny >= 0.59);
        if (border) return [56, 189, 248, 255];
        // Grid lines on board
        if ((x % 20 === 0) || (y % 20 === 0)) return [14, 116, 144, 255];
        return [8, 47, 73, 255];
      }
      // Desks at bottom
      if (ny > 0.75) return [15, 23, 42, 255];
      // Room wall gradient
      return [
        Math.floor(11 + ny * 20),
        Math.floor(19 + ny * 30),
        Math.floor(43 + ny * 40),
        255
      ];
    }

    if (bgType === 'hitam') {
      // Alert room with red radial glow & warning radar
      const cx = w / 2;
      const cy = h / 2;
      const dist = Math.hypot(x - cx, y - cy);
      if (Math.abs(dist - 100) < 2 || Math.abs(dist - 160) < 2) {
        return [239, 68, 68, 255]; // Red radar ring
      }
      const r = Math.min(255, Math.floor(60 - dist * 0.15));
      return [Math.max(10, r), 5, 12, 255];
    }

    if (bgType === 'hologram') {
      // Blue tactical ocean hologram
      const cx = w / 2;
      const cy = h / 2;
      const dist = Math.hypot(x - cx, y - cy);
      if (Math.abs(dist - 120) < 2 || Math.abs(dist - 80) < 2 || Math.abs(dist - 40) < 2) {
        return [14, 165, 233, 255]; // Cyan radar rings
      }
      if (x % 30 === 0 || y % 30 === 0) {
        return [2, 132, 199, 100];
      }
      return [3, 15, 38, 255];
    }

    if (bgType === 'helikopter') {
      // Helipad roof at dusk with yellow 'H'
      if (ny > 0.7) {
        const cx = w / 2;
        const cy = h * 0.85;
        const dist = Math.hypot(x - cx, (y - cy) * 2);
        if (Math.abs(dist - 45) < 3) return [234, 179, 8, 255]; // Yellow helipad circle
        return [15, 23, 42, 255];
      }
      // Night purple sky
      return [
        Math.floor(30 + (1 - ny) * 20),
        Math.floor(27 + (1 - ny) * 15),
        Math.floor(75 + (1 - ny) * 40),
        255
      ];
    }

    return [10, 15, 30, 255];
  });
}

console.log('Generating binary PNG assets...');

// Characters
const mikaelColor = [6, 182, 212];
const kaelaColor = [236, 72, 153];
const jenderalColor = [234, 179, 8];

fs.writeFileSync(path.join(outDir, 'mikael-terbang.png'), generateCharacterPng(mikaelColor, 'mikael', true));
fs.writeFileSync(path.join(outDir, 'kaela-terbang.png'), generateCharacterPng(kaelaColor, 'kaela', true));

fs.writeFileSync(path.join(outDir, 'mikael-nguap.png'), generateCharacterPng(mikaelColor, 'mikael', false));
fs.writeFileSync(path.join(outDir, 'kaela-santai.png'), generateCharacterPng(kaelaColor, 'kaela', false));
fs.writeFileSync(path.join(outDir, 'mikael-murung.png'), generateCharacterPng(mikaelColor, 'mikael', false));
fs.writeFileSync(path.join(outDir, 'kaela-serius.png'), generateCharacterPng(kaelaColor, 'kaela', false));
fs.writeFileSync(path.join(outDir, 'mikael-siaga.png'), generateCharacterPng(mikaelColor, 'mikael', false));
fs.writeFileSync(path.join(outDir, 'jenderal.png'), generateCharacterPng(jenderalColor, 'jenderal', false));
fs.writeFileSync(path.join(outDir, 'mikael-senyum.png'), generateCharacterPng(mikaelColor, 'mikael', false));

// Backgrounds (Note: browsers handle PNG buffers even for .jpg URLs, or we can also make .jpg)
fs.writeFileSync(path.join(outDir, 'bg-kelas.jpg'), generateBackgroundPng('kelas'));
fs.writeFileSync(path.join(outDir, 'bg-hitam.jpg'), generateBackgroundPng('hitam'));
fs.writeFileSync(path.join(outDir, 'bg-hologram.jpg'), generateBackgroundPng('hologram'));
fs.writeFileSync(path.join(outDir, 'bg-helikopter.jpg'), generateBackgroundPng('helikopter'));

console.log('All 13 binary image assets generated successfully!');
