function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Fast queue-based Flood Fill (supports solid fill & vertical/diagonal gradient fill)
 * Respects black line-art barrier mask (`lineAlphaMask`) so outlines never get overwritten
 * and avoids white anti-aliasing halos by bleeding 1px under the black outline layer.
 */
export function smartFloodFill(
  colorImageData: ImageData,
  lineAlphaMask: Uint8Array | null,
  startX: number,
  startY: number,
  fillHex: string,
  gradientEndHex?: string
): boolean {
  const { width, height, data } = colorImageData;
  let sx = Math.floor(startX);
  let sy = Math.floor(startY);

  if (sx < 0 || sx >= width || sy < 0 || sy >= height) return false;

  const isLine = (x: number, y: number) => {
    if (!lineAlphaMask) return false;
    return lineAlphaMask[y * width + x] > 110;
  };

  // If user tapped directly on a thick black line, nudge to nearest open pixel within 4px
  if (isLine(sx, sy)) {
    let found = false;
    for (let r = 1; r <= 4 && !found; r++) {
      for (let dy = -r; dy <= r && !found; dy++) {
        for (let dx = -r; dx <= r && !found; dx++) {
          const nx = sx + dx;
          const ny = sy + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && !isLine(nx, ny)) {
            sx = nx;
            sy = ny;
            found = true;
          }
        }
      }
    }
    if (!found) return false;
  }

  const startIdx = (sy * width + sx) * 4;
  const sr = data[startIdx];
  const sg = data[startIdx + 1];
  const sb = data[startIdx + 2];

  const [fr, fg, fb] = hexToRgb(fillHex);
  const [er, eg, eb] = gradientEndHex ? hexToRgb(gradientEndHex) : [fr, fg, fb];

  // Skip if solid fill and already same color
  if (!gradientEndHex && Math.abs(sr - fr) < 6 && Math.abs(sg - fg) < 6 && Math.abs(sb - fb) < 6) {
    return false;
  }

  const tolerance = 38;
  const visited = new Uint8Array(width * height);
  const filledPixels: number[] = [];
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const startPixel = sy * width + sx;
  queue[tail++] = startPixel;
  visited[startPixel] = 1;

  let minY = sy;
  let maxY = sy;

  const matchesStart = (pIdx: number) => {
    const i = pIdx * 4;
    return (
      Math.abs(data[i] - sr) <= tolerance &&
      Math.abs(data[i + 1] - sg) <= tolerance &&
      Math.abs(data[i + 2] - sb) <= tolerance
    );
  };

  while (head < tail) {
    const p = queue[head++];
    const px = p % width;
    const py = (p - px) / width;

    filledPixels.push(p);
    if (py < minY) minY = py;
    if (py > maxY) maxY = py;

    // 4-neighbors
    if (px > 0) {
      const np = p - 1;
      if (!visited[np] && !isLine(px - 1, py) && matchesStart(np)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (px < width - 1) {
      const np = p + 1;
      if (!visited[np] && !isLine(px + 1, py) && matchesStart(np)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (py > 0) {
      const np = p - width;
      if (!visited[np] && !isLine(px, py - 1) && matchesStart(np)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (py < height - 1) {
      const np = p + width;
      if (!visited[np] && !isLine(px, py + 1) && matchesStart(np)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
  }

  // 1px edge bleed under semi-transparent outline edges so there are no white gaps
  if (lineAlphaMask) {
    const edgeSet: number[] = [];
    for (let k = 0; k < filledPixels.length; k++) {
      const p = filledPixels[k];
      const px = p % width;
      const py = (p - px) / width;
      const neighbors = [
        px > 0 ? p - 1 : -1,
        px < width - 1 ? p + 1 : -1,
        py > 0 ? p - width : -1,
        py < height - 1 ? p + width : -1,
      ];
      for (const np of neighbors) {
        if (np >= 0 && !visited[np] && lineAlphaMask[np] > 40) {
          visited[np] = 1;
          edgeSet.push(np);
        }
      }
    }
    for (let k = 0; k < edgeSet.length; k++) {
      filledPixels.push(edgeSet[k]);
    }
  }

  const spanY = Math.max(1, maxY - minY);
  for (let k = 0; k < filledPixels.length; k++) {
    const p = filledPixels[k];
    const py = Math.floor(p / width);
    const ratio = gradientEndHex ? (py - minY) / spanY : 0;
    const i = p * 4;
    data[i] = Math.round(fr + (er - fr) * ratio);
    data[i + 1] = Math.round(fg + (eg - fg) * ratio);
    data[i + 2] = Math.round(fb + (eb - fb) * ratio);
    data[i + 3] = 255;
  }

  return filledPixels.length > 0;
}
