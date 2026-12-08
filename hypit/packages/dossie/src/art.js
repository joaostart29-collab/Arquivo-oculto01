import { deflateSync } from "node:zlib";

// Small, deterministic textures encoded once in Node so every frame reuses the same bytes.
function crc32(buf) {
  let crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    let c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
/** Gray+alpha noise PNG as a data URI. With holes > 0 it is an ink mask: opaque with sparse gaps. */
export function noisePng(size, seed, alphaMax, holes = 0) {
  let s = seed >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const row = size * 2 + 1;
  const raw = Buffer.alloc(row * size);
  for (let y = 0; y < size; y++) {
    raw[y * row] = 0;
    for (let x = 0; x < size; x++) {
      const v = rnd();
      const i = y * row + 1 + x * 2;
      raw[i] = v > 0.5 ? 255 : 0;
      raw[i + 1] = holes ? (v < holes ? Math.floor((v / holes) * 120) : 255) : Math.floor(Math.abs(v - 0.5) * 2 * alphaMax);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 4;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  return "data:image/png;base64," + png.toString("base64");
}

// Simplified outline of mainland Australia and Tasmania (longitude, latitude).
const mainland = [
  [142.5, -10.7], [143.5, -14.0], [145.3, -15.0], [145.9, -17.0], [146.3, -19.0], [148.8, -20.3], [150.5, -22.5],
  [151.5, -24.0], [153.0, -25.5], [153.6, -28.2], [153.0, -31.0], [152.5, -32.5], [151.2, -33.9], [150.2, -35.7],
  [149.9, -37.5], [147.7, -37.9], [146.4, -39.1], [144.9, -37.9], [143.5, -38.8], [141.6, -38.4], [140.0, -37.5],
  [139.6, -36.5], [138.9, -35.5], [138.5, -34.6], [138.1, -34.2], [137.8, -35.1], [137.4, -34.9], [137.8, -32.6],
  [136.6, -33.9], [135.9, -34.8], [135.2, -34.4], [134.2, -33.0], [132.0, -32.0], [129.0, -31.7], [126.0, -32.3],
  [124.0, -33.0], [122.0, -33.9], [119.9, -34.0], [118.0, -35.0], [115.0, -34.3], [115.7, -32.0], [115.0, -29.5],
  [113.5, -26.5], [113.7, -24.0], [113.9, -22.0], [116.0, -20.7], [118.5, -20.3], [121.0, -19.5], [122.2, -18.0],
  [123.5, -16.5], [125.0, -14.6], [126.8, -13.9], [128.2, -15.0], [129.5, -14.9], [130.0, -13.0], [130.8, -12.4],
  [132.5, -11.5], [134.0, -12.0], [136.0, -12.0], [136.8, -12.2], [136.0, -13.5], [135.5, -14.8], [137.5, -16.2],
  [139.3, -17.4], [140.8, -17.5], [141.5, -15.5], [141.6, -13.0], [142.0, -11.0],
];
const tasmania = [[144.6, -40.7], [148.3, -40.9], [148.0, -43.2], [146.0, -43.6], [145.2, -42.2]];
const K = 15.5;
export const project = ([lon, lat]) => [((lon - 112) * K).toFixed(1), ((-lat - 10) * K * 1.12).toFixed(1)];
const path = (pts) => "M" + pts.map((p) => project(p).join(",")).join("L") + "Z";
export const australiaPath = path(mainland) + path(tasmania);
export const adelaide = project([138.6, -34.93]).map(Number);
