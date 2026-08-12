/** Minimal image dimension detection for admin-uploaded files. */

export interface Dimensions {
  width: number;
  height: number;
}

function pngDims(buf: Uint8Array): Dimensions | null {
  if (buf.length < 24 || buf[0] !== 0x89 || buf[12] !== 0x49) return null;
  const width = buf[16] * 256 ** 3 + buf[17] * 256 ** 2 + buf[18] * 256 + buf[19];
  const height = buf[20] * 256 ** 3 + buf[21] * 256 ** 2 + buf[22] * 256 + buf[23];
  if (width === 0 || height === 0) return null;
  return { width, height };
}

function jpegDims(buf: Uint8Array): Dimensions | null {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0xd9) {
      i += 2;
      continue;
    }
    const len = buf[i + 2] * 256 + buf[i + 3];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      const height = buf[i + 5] * 256 + buf[i + 6];
      const width = buf[i + 7] * 256 + buf[i + 8];
      if (width === 0 || height === 0) return null;
      return { width, height };
    }
    i += 2 + len;
  }
  return null;
}

function gifDims(buf: Uint8Array): Dimensions | null {
  if (buf.length < 10 || buf[0] !== 0x47) return null;
  const width = buf[6] + buf[7] * 256;
  const height = buf[8] + buf[9] * 256;
  if (width === 0 || height === 0) return null;
  return { width, height };
}

function webpDims(buf: Uint8Array): Dimensions | null {
  if (buf.length < 30) return null;
  const tag = String.fromCharCode(buf[0], buf[1], buf[2], buf[3], buf[4]);
  if (tag.slice(0, 4) !== "RIFF") return null;
  const hasDimensions = (i: number) => {
    const w1 = buf[i] | (buf[i + 1] << 8);
    const h1 = buf[i + 2] | (buf[i + 3] << 8);
    if (w1 === 0 || h1 === 0) return null;
    return { width: w1 & 0x3fff, height: h1 & 0x3fff };
  };
  if (String.fromCharCode(buf[8], buf[9], buf[10], buf[11]) === "VP8 ") return hasDimensions(26);
  if (String.fromCharCode(buf[8], buf[9], buf[10], buf[11]) === "VP8L") {
    const b2 = buf[24] | (buf[25] << 8) | (buf[26] << 16);
    const w = (b2 & 0x3fff) + 1;
    const h = ((b2 >> 14) & 0x3fff) + 1;
    return { width: w, height: h };
  }
  if (String.fromCharCode(buf[12], buf[13], buf[14], buf[15]) === "VP8X") {
    return hasDimensions(24);
  }
  return null;
}

function svgDims(text: string): Dimensions | null {
  const widthMatch = text.match(/width=["']([\d.]+)(?:px)?["']/i);
  const heightMatch = text.match(/height=["']([\d.]+)(?:px)?["']/i);
  const viewBoxMatch = text.match(/viewBox=["']([\d.\s]+)["']/i);
  let width = widthMatch ? parseFloat(widthMatch[1]) : NaN;
  let height = heightMatch ? parseFloat(heightMatch[1]) : NaN;
  if ((!width || !height) && viewBoxMatch) {
    const parts = viewBoxMatch[1].trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      width = width || parts[2];
      height = height || parts[3];
    }
  }
  if (!width || !height) return null;
  return { width: Math.round(width), height: Math.round(height) };
}

export function getImageDimensions(file: File): Promise<Dimensions | null> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return file
    .arrayBuffer()
    .then((buffer) => {
      const buf = new Uint8Array(buffer);
      switch (ext) {
        case "png":
          return pngDims(buf);
        case "jpg":
        case "jpeg":
          return jpegDims(buf);
        case "gif":
          return gifDims(buf);
        case "webp":
          return webpDims(buf);
        case "svg":
          return svgDims(new TextDecoder("utf-8").decode(buf));
        default:
          return null;
      }
    })
    .catch(() => null);
}