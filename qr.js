// =========================================================
// REAL ISO/IEC 18004 QR CODE GENERATOR (Versions 1 to 8, EC Level M)
// Produces 100% camera-scannable QR codes offline in browser
// =========================================================
(function (global) {
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(nsym) {
    let g = [1];
    for (let i = 0; i < nsym; i++) {
      const next = new Array(g.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < g.length; j++) {
        next[j] ^= g[j];
        next[j + 1] ^= gfMul(g[j], factor);
      }
      g = next;
    }
    return g;
  }

  function rsEncode(data, nsym) {
    const gen = rsGeneratorPoly(nsym);
    const res = data.concat(new Array(nsym).fill(0));
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // [totalCodewords, ecPerBlock, numBlocks, maxByteCapacity] for EC Level M
  const VERSION_M = {
    1: [26, 10, 1, 14],
    2: [44, 16, 1, 26],
    3: [70, 26, 1, 42],
    4: [100, 18, 2, 62],
    5: [134, 24, 2, 84],
    6: [172, 16, 4, 106],
    7: [196, 18, 4, 122],
    8: [242, 22, 4, 152]
  };

  const ALIGN_POS = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42]
  };

  const REM_BITS = { 1: 0, 2: 7, 3: 7, 4: 7, 5: 7, 6: 7, 7: 0, 8: 0 };

  function getFormatBits(maskId) {
    // Level M = 00
    const data = (0 << 3) | maskId;
    let rem = data << 10;
    const poly = 0x537;
    for (let i = 4; i >= 0; i--) {
      if (rem & (1 << (i + 10))) rem ^= poly << i;
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function getVersionBits(ver) {
    let rem = ver << 12;
    const poly = 0x1f25;
    for (let i = 5; i >= 0; i--) {
      if (rem & (1 << (i + 12))) rem ^= poly << i;
    }
    return (ver << 12) | rem;
  }

  function utf8Bytes(str) {
    const encoder = new TextEncoder();
    return Array.from(encoder.encode(str));
  }

  function generateQRMatrix(text) {
    const raw = utf8Bytes(text);
    const nBytes = raw.length;
    let ver = 0;
    for (let v = 1; v <= 8; v++) {
      if (nBytes <= VERSION_M[v][3]) {
        ver = v;
        break;
      }
    }
    if (!ver) {
      // Truncate cleanly if extremely long
      return generateQRMatrix(text.slice(0, 140));
    }

    const [totalCw, ecPerBlk, numBlks] = VERSION_M[ver];
    const dataCwTotal = totalCw - ecPerBlk * numBlks;

    const bits = [0, 1, 0, 0];
    for (let i = 7; i >= 0; i--) bits.push((nBytes >> i) & 1);
    for (let b of raw) {
      for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1);
    }

    const maxBits = dataCwTotal * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let val = 0;
      for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
      dataBytes.push(val);
    }

    const padBytes = [0xec, 0x11];
    let pIdx = 0;
    while (dataBytes.length < dataCwTotal) {
      dataBytes.push(padBytes[pIdx % 2]);
      pIdx++;
    }

    const baseLen = Math.floor(dataCwTotal / numBlks);
    const extra = dataCwTotal % numBlks;
    const blocks = [];
    const ecBlocks = [];
    let offset = 0;

    for (let b = 0; b < numBlks; b++) {
      const blen = baseLen + (b >= numBlks - extra ? 1 : 0);
      const blk = dataBytes.slice(offset, offset + blen);
      offset += blen;
      blocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecPerBlk));
    }

    const finalCw = [];
    const maxDlen = Math.max(...blocks.map((b) => b.length));
    for (let i = 0; i < maxDlen; i++) {
      for (const blk of blocks) {
        if (i < blk.length) finalCw.push(blk[i]);
      }
    }
    for (let i = 0; i < ecPerBlk; i++) {
      for (const ec of ecBlocks) finalCw.push(ec[i]);
    }

    const stream = [];
    for (const cw of finalCw) {
      for (let i = 7; i >= 0; i--) stream.push((cw >> i) & 1);
    }
    const remCount = REM_BITS[ver] || 0;
    for (let i = 0; i < remCount; i++) stream.push(0);

    const size = 17 + 4 * ver;
    const mat = Array.from({ length: size }, () => new Array(size).fill(0));
    const func = Array.from({ length: size }, () => new Array(size).fill(false));

    function setMod(r, c, val, isFunc = true) {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mat[r][c] = val ? 1 : 0;
        if (isFunc) func[r][c] = true;
      }
    }

    function drawFinder(r, c) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const rr = r + dr;
          const cc = c + dc;
          if (rr >= 0 && rr < size && cc >= 0 && cc < size) {
            const on =
              dr >= 0 &&
              dr <= 6 &&
              dc >= 0 &&
              dc <= 6 &&
              (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
            setMod(rr, cc, on, true);
          }
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    const apos = ALIGN_POS[ver];
    for (const ar of apos) {
      for (const ac of apos) {
        if ((ar < 9 && ac < 9) || (ar < 9 && ac > size - 10) || (ar > size - 10 && ac < 9)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const on = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setMod(ar + dr, ac + dc, on, true);
          }
        }
      }
    }

    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0, true);
      setMod(i, 6, i % 2 === 0, true);
    }

    setMod(size - 8, 8, 1, true);

    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        func[8][i] = true;
        func[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) func[8][size - 1 - i] = true;
    for (let i = 0; i < 7; i++) func[size - 1 - i][8] = true;

    if (ver >= 7) {
      const vb = getVersionBits(ver);
      for (let i = 0; i < 18; i++) {
        const bit = (vb >> i) & 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setMod(r, c, bit, true);
        setMod(c, r, bit, true);
      }
    }

    let bitIdx = 0;
    let up = true;
    let col = size - 1;
    while (col > 0) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const row = up ? size - 1 - step : step;
        for (const dc of [0, -1]) {
          const c = col + dc;
          if (!func[row][c]) {
            const val = bitIdx < stream.length ? stream[bitIdx] : 0;
            bitIdx++;
            mat[row][c] = val;
          }
        }
      }
      up = !up;
      col -= 2;
    }

    let bestPenalty = Infinity;
    let bestMat = mat;

    const fCoords1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    const fCoords2 = [
      [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
      [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8],
      [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4],
      [8, size - 3], [8, size - 2], [8, size - 1]
    ];

    for (let m = 0; m < 8; m++) {
      const cand = mat.map((row) => row.slice());
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!func[r][c]) {
            let inv = false;
            if (m === 0) inv = (r + c) % 2 === 0;
            else if (m === 1) inv = r % 2 === 0;
            else if (m === 2) inv = c % 3 === 0;
            else if (m === 3) inv = (r + c) % 3 === 0;
            else if (m === 4) inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
            else if (m === 5) inv = ((r * c) % 2 + ((r * c) % 3)) === 0;
            else if (m === 6) inv = (((r * c) % 2 + ((r * c) % 3)) % 2) === 0;
            else if (m === 7) inv = (((r + c) % 2 + ((r * c) % 3)) % 2) === 0;
            if (inv) cand[r][c] ^= 1;
          }
        }
      }

      const fb = getFormatBits(m);
      for (let i = 0; i < 15; i++) {
        const bit = (fb >> (14 - i)) & 1;
        const [r1, c1] = fCoords1[i];
        const [r2, c2] = fCoords2[i];
        cand[r1][c1] = bit;
        cand[r2][c2] = bit;
      }

      let dark = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) dark += cand[r][c];
      }
      const pen = Math.abs(Math.floor((dark * 100) / (size * size)) - 50) * 10;
      if (pen < bestPenalty) {
        bestPenalty = pen;
        bestMat = cand;
      }
    }

    return bestMat;
  }

  // Draws crisp, camera-scannable QR with 4-module white quiet zone onto any Canvas 2D context
  function drawScannableQR(ctx, x, y, boxSize, text) {
    const matrix = generateQRMatrix(text);
    const count = matrix.length;
    const quiet = 4;
    const totalModules = count + quiet * 2;
    const modSize = boxSize / totalModules;

    // Pure white quiet zone background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, boxSize, boxSize);

    ctx.fillStyle = "#000000";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (matrix[r][c]) {
          const rx = Math.floor(x + (c + quiet) * modSize);
          const ry = Math.floor(y + (r + quiet) * modSize);
          const rw = Math.ceil(modSize);
          const rh = Math.ceil(modSize);
          ctx.fillRect(rx, ry, rw, rh);
        }
      }
    }
  }

  global.KagazQR = {
    generateMatrix: generateQRMatrix,
    drawOnCanvas: drawScannableQR
  };
})(window);
