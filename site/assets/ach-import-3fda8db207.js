(() => {
  'use strict';

  const MINIMAP_SPRITE_URL = './assets/hero-minimaps-cd188e1c.png';

  const EXAMPLE_URLS = {
    upgrades: './assets/import-examples/upgrades-d6260019.webp',
    heroes: './assets/import-examples/heroes-2fec38a6.webp',
    heroes5: './assets/import-examples/heroes5-bb34e7c2.webp',
    antiques: './assets/import-examples/antiques-9ef6d987.webp',
    souvenirs: './assets/import-examples/souvenirs-c2668c48.webp',
  };

  // Official 9 default starter heroes & 22 unlockable heroes from Valve's blessings.vdata.
  const STARTER_HERO_IDS = [
    'bex', 'crystal-maiden', 'dark-seer', 'gyrocopter', 'hoodwink',
    'kunkka', 'legion-commander', 'lina', 'timbersaw',
  ];
  const STARTER_SET = new Set(STARTER_HERO_IDS);

  const UPGRADE_ROW_IDS = [
    'power', 'resources', 'attack', 'spells', 'survival', 'shop', 'discounts', 'fortune',
  ];

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => resolve(im);
      im.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      im.src = src;
    });
  }

  function extractVec(src, sx, sy, sw, sh, N, circleMask, alphaThreshold = 0) {
    const c = document.createElement('canvas');
    c.width = N;
    c.height = N;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(src, sx, sy, sw, sh, 0, 0, N, N);
    const d = ctx.getImageData(0, 0, N, N).data;
    const v = [];
    const half = (N - 1) / 2;
    const r2 = (N * 0.42) ** 2;
    for (let y = 0; y < N; y += 1) {
      for (let x = 0; x < N; x += 1) {
        if (circleMask && ((x - half) ** 2 + (y - half) ** 2 > r2)) continue;
        const i = (y * N + x) * 4;
        if (alphaThreshold > 0 && d[i + 3] < alphaThreshold) {
          v.push(24, 29, 34); // composite transparent pixels over tooltip bg
        } else {
          v.push(d[i], d[i + 1], d[i + 2]);
        }
      }
    }
    let mean = 0;
    for (let i = 0; i < v.length; i += 1) mean += v[i];
    mean /= v.length || 1;
    let norm = 0;
    for (let i = 0; i < v.length; i += 1) {
      v[i] -= mean;
      norm += v[i] * v[i];
    }
    norm = Math.sqrt(norm) || 1;
    for (let i = 0; i < v.length; i += 1) v[i] /= norm;
    return v;
  }

  function dot(a, b) {
    let s = 0;
    for (let i = 0; i < a.length; i += 1) s += a[i] * b[i];
    return s;
  }

  // Monotonic DP: assign strictly increasing reference indices r_0 < r_1 < ... < r_{K-1}.
  function monotonicAssign(scoreRows, numRefs) {
    const K = scoreRows.length;
    if (K === 0 || K > numRefs) return [];
    const NEG = -1e9;
    const dp = Array.from({ length: K }, () => new Float64Array(numRefs).fill(NEG));
    const prev = Array.from({ length: K }, () => new Int32Array(numRefs).fill(-1));
    for (let j = 0; j < numRefs; j += 1) dp[0][j] = scoreRows[0][j];
    for (let i = 1; i < K; i += 1) {
      let bestVal = NEG;
      let bestIdx = -1;
      for (let j = i; j < numRefs; j += 1) {
        if (dp[i - 1][j - 1] > bestVal) {
          bestVal = dp[i - 1][j - 1];
          bestIdx = j - 1;
        }
        dp[i][j] = bestVal + scoreRows[i][j];
        prev[i][j] = bestIdx;
      }
    }
    let endJ = K - 1;
    for (let j = K; j < numRefs; j += 1) {
      if (dp[K - 1][j] > dp[K - 1][endJ]) endJ = j;
    }
    const chosen = new Array(K);
    let cur = endJ;
    for (let i = K - 1; i >= 0; i -= 1) {
      chosen[i] = cur;
      cur = prev[i][cur];
    }
    return chosen;
  }

  // Best-score-first matching with no ordering assumption; each reference is used once.
  function greedyAssign(scoreRows) {
    const pairs = [];
    scoreRows.forEach((row, i) => row.forEach((score, j) => pairs.push([score, i, j])));
    pairs.sort((a, b) => b[0] - a[0]);
    const chosen = new Array(scoreRows.length).fill(-1);
    const used = new Set();
    pairs.forEach(([, i, j]) => {
      if (chosen[i] >= 0 || used.has(j)) return;
      chosen[i] = j;
      used.add(j);
    });
    return chosen.includes(-1) ? [] : chosen;
  }

  // Match detected badges against `refs` by trying each monotonic ordering in `keys`,
  // falling back to unordered greedy matching when none fits (e.g. other client languages).
  function assignOrdered(scoreRows, refs, keys) {
    const total = (chosen) => chosen.reduce((sum, j, i) => sum + scoreRows[i][j], 0);
    const free = greedyAssign(scoreRows);
    let best = [];
    keys.forEach((key) => {
      const order = refs.map((_, j) => j)
        .sort((a, b) => (refs[a][key] < refs[b][key] ? -1 : refs[a][key] > refs[b][key] ? 1 : 0));
      const chosen = monotonicAssign(scoreRows.map((row) => order.map((j) => row[j])), refs.length)
        .map((k) => order[k]);
      if (!best.length || total(chosen) > total(best)) best = chosen;
    });
    return total(best) >= total(free) - 0.06 * scoreRows.length ? best : free;
  }

  // Lazy-loaded reference caches
  const refCache = {
    heroRefs: null,       // 31 heroes
    heroUnlockRefs: null, // subset of 22 unlockable heroes
    antRefs: null,        // 31 antiques
    svRefs: null,         // 184 souvenirs sorted by internal ID
    digitTemplates: null, // 0..9 binary templates (16x22)
  };

  async function ensureHeroRefs(data) {
    if (refCache.heroRefs) return refCache;
    const sprite = await loadImage(MINIMAP_SPRITE_URL);
    // Sprite columns are ordered by lookup-data hero.id ascending
    const sortedById = (data.heroes || []).map((h) => h.id).sort();
    const indexById = new Map(sortedById.map((id, i) => [id, i]));

    const refs = (data.heroes || []).map((h) => {
      const col = indexById.get(h.id);
      const sx = col * 32;
      // Composite minimap sprite cell onto tooltip bg (#181d22) before extracting vector
      const tmp = document.createElement('canvas');
      tmp.width = 32;
      tmp.height = 32;
      const tctx = tmp.getContext('2d');
      tctx.fillStyle = '#181d22';
      tctx.fillRect(0, 0, 32, 32);
      tctx.drawImage(sprite, sx, 0, 32, 32, 0, 0, 32, 32);
      return {
        id: h.id,
        name: h.name,
        nameEn: h.nameEn,
        vec: extractVec(tmp, 2, 2, 28, 28, 22, false),
      };
    });
    refCache.heroRefs = refs;
    refCache.heroUnlockRefs = refs.filter((r) => !STARTER_SET.has(r.id));
    return refCache;
  }

  async function ensureAntiqueRefs(data) {
    if (refCache.antRefs) return refCache.antRefs;
    const refs = await Promise.all((data.antiques || []).map(async (a) => {
      const im = await loadImage(a.icon);
      return {
        id: a.id,
        name: a.name,
        nameEn: a.nameEn,
        vec: extractVec(im, im.width * 0.08, im.height * 0.08, im.width * 0.84, im.height * 0.84, 24, false),
      };
    }));
    refCache.antRefs = refs;
    return refs;
  }

  async function ensureSouvenirRefs(data) {
    if (refCache.svRefs) return refCache.svRefs;
    const svSorted = [...(data.souvenirs || [])].sort((a, b) => a.id.localeCompare(b.id));
    const refs = await Promise.all(svSorted.map(async (sv) => {
      const im = await loadImage(sv.icon);
      // Rectangular item icons (88x64) render full-frame inside the circular badge; square ability
      // icons (96x96) are zoomed so their outer 14% margin falls outside the circle.
      const m = im.width !== im.height ? 0 : im.width * 0.14;
      return {
        id: sv.id,
        name: sv.name,
        nameEn: sv.nameEn,
        vec: extractVec(im, m, m, im.width - 2 * m, im.height - 2 * m, 24, true),
      };
    }));
    refCache.svRefs = refs;
    return refs;
  }

  function ensureDigitTemplates() {
    if (refCache.digitTemplates) return refCache.digitTemplates;
    const TW = 16;
    const TH = 22;
    const templates = [];
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 48;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const fonts = [
      '800 32px "Radiance", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
      '700 32px Georgia, "Times New Roman", serif',
    ];
    for (let dig = 0; dig <= 9; dig += 1) {
      const variants = [];
      fonts.forEach((fnt) => {
        ctx.clearRect(0, 0, 48, 48);
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 48, 48);
        ctx.fillStyle = '#fff';
        ctx.font = fnt;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(dig), 24, 24);
        const raw = ctx.getImageData(0, 0, 48, 48).data;
        let x0 = 48, y0 = 48, x1 = 0, y1 = 0;
        for (let y = 0; y < 48; y += 1) {
          for (let x = 0; x < 48; x += 1) {
            if (raw[(y * 48 + x) * 4] > 110) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        const tc = document.createElement('canvas');
        tc.width = TW;
        tc.height = TH;
        const tctx = tc.getContext('2d', { willReadFrequently: true });
        tctx.drawImage(c, x0, y0, x1 - x0 + 1, y1 - y0 + 1, 0, 0, TW, TH);
        const td = tctx.getImageData(0, 0, TW, TH).data;
        const v = new Float32Array(TW * TH);
        let mean = 0;
        for (let i = 0; i < TW * TH; i += 1) {
          v[i] = td[i * 4];
          mean += v[i];
        }
        mean /= v.length;
        let norm = 0;
        for (let i = 0; i < v.length; i += 1) {
          v[i] -= mean;
          norm += v[i] * v[i];
        }
        norm = Math.sqrt(norm) || 1;
        for (let i = 0; i < v.length; i += 1) v[i] /= norm;
        variants.push({ vec: v, aspect: (x1 - x0 + 1) / (y1 - y0 + 1) });
      });
      templates.push(variants);
    }
    refCache.digitTemplates = templates;
    return templates;
  }

  // Detect Difficulty shield number (1..99) in the upper-left panel of full-screen Midway screenshots.
  function detectDifficulty(img, d, W, H) {
    // Crimson shield lives around x in [12%..32% W], y in [7%..22% H]
    const xStart = Math.floor(W * 0.12);
    const xEnd = Math.floor(W * 0.34);
    const yStart = Math.floor(H * 0.07);
    const yEnd = Math.floor(H * 0.22);
    let sx0 = W, sy0 = H, sx1 = 0, sy1 = 0, scnt = 0;
    for (let y = yStart; y < yEnd; y += 2) {
      for (let x = xStart; x < xEnd; x += 2) {
        const i = (y * W + x) * 4;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        if (r > 95 && r - g > 48 && r - b > 38) {
          if (x < sx0) sx0 = x;
          if (x > sx1) sx1 = x;
          if (y < sy0) sy0 = y;
          if (y > sy1) sy1 = y;
          scnt += 1;
        }
      }
    }
    const sw = sx1 - sx0;
    const sh = sy1 - sy0;
    if (scnt < 60 || sw < 24 || sh < 24 || sw > W * 0.12 || sh > H * 0.14) return null;

    // Extract bright white pixels inside the shield's inner region (where the difficulty number sits)
    const ix0 = Math.floor(sx0 + sw * 0.16);
    const ix1 = Math.ceil(sx1 - sw * 0.16);
    const iy0 = Math.floor(sy0 + sh * 0.18);
    const iy1 = Math.ceil(sy1 - sh * 0.24);
    const iw = ix1 - ix0;
    const ih = iy1 - iy0;
    if (iw < 10 || ih < 10) return null;

    const colWhite = new Int32Array(iw);
    for (let x = 0; x < iw; x += 1) {
      let c = 0;
      for (let y = 0; y < ih; y += 1) {
        const i = ((iy0 + y) * W + (ix0 + x)) * 4;
        if (d[i] > 185 && d[i + 1] > 180 && d[i + 2] > 180) c += 1;
      }
      colWhite[x] = c;
    }

    // Segment 1 or 2 digit columns
    const segs = [];
    let inS = false, bs = 0;
    for (let x = 0; x < iw; x += 1) {
      if (colWhite[x] >= 2 && !inS) {
        inS = true;
        bs = x;
      } else if (colWhite[x] < 2 && inS) {
        inS = false;
        if (x - bs >= 3) segs.push([bs, x - 1]);
      }
    }
    if (inS && iw - bs >= 3) segs.push([bs, iw - 1]);
    if (!segs.length || segs.length > 2) return null;

    const templates = ensureDigitTemplates();
    const TW = 16;
    const TH = 22;
    const dc = document.createElement('canvas');
    dc.width = TW;
    dc.height = TH;
    const dctx = dc.getContext('2d', { willReadFrequently: true });

    let numStr = '';
    let minConf = 1;
    for (const [dx0, dx1] of segs) {
      let dy0 = ih, dy1 = 0;
      for (let y = 0; y < ih; y += 1) {
        for (let x = dx0; x <= dx1; x += 1) {
          const i = ((iy0 + y) * W + (ix0 + x)) * 4;
          if (d[i] > 185 && d[i + 1] > 180 && d[i + 2] > 180) {
            if (y < dy0) dy0 = y;
            if (y > dy1) dy1 = y;
          }
        }
      }
      const dw = dx1 - dx0 + 1;
      const dh = dy1 - dy0 + 1;
      if (dh < 8) return null;

      // Render binarized white mask of this digit scaled to 16x22
      const maskC = document.createElement('canvas');
      maskC.width = dw;
      maskC.height = dh;
      const mctx = maskC.getContext('2d');
      const mid = mctx.createImageData(dw, dh);
      for (let y = 0; y < dh; y += 1) {
        for (let x = 0; x < dw; x += 1) {
          const si = ((iy0 + dy0 + y) * W + (ix0 + dx0 + x)) * 4;
          const lum = (d[si] > 175 && d[si + 1] > 170 && d[si + 2] > 170) ? 255 : 0;
          const di = (y * dw + x) * 4;
          mid.data[di] = lum;
          mid.data[di + 1] = lum;
          mid.data[di + 2] = lum;
          mid.data[di + 3] = 255;
        }
      }
      mctx.putImageData(mid, 0, 0);
      dctx.clearRect(0, 0, TW, TH);
      dctx.drawImage(maskC, 0, 0, dw, dh, 0, 0, TW, TH);
      const td = dctx.getImageData(0, 0, TW, TH).data;
      const v = new Float32Array(TW * TH);
      let mean = 0;
      for (let i = 0; i < TW * TH; i += 1) { v[i] = td[i * 4]; mean += v[i]; }
      mean /= v.length;
      let norm = 0;
      for (let i = 0; i < v.length; i += 1) { v[i] -= mean; norm += v[i] * v[i]; }
      norm = Math.sqrt(norm) || 1;
      for (let i = 0; i < v.length; i += 1) v[i] /= norm;

      const asp = dw / dh;
      let bestDig = 0;
      let bestScore = -1e9;
      for (let dig = 0; dig <= 9; dig += 1) {
        for (const variant of templates[dig]) {
          // Slight aspect penalty helps distinguish narrow '1' cleanly
          const score = dot(v, variant.vec) - Math.abs(asp - variant.aspect) * 0.25;
          if (score > bestScore) {
            bestScore = score;
            bestDig = dig;
          }
        }
      }
      minConf = Math.min(minConf, bestScore);
      numStr += String(bestDig);
    }

    const val = parseInt(numStr, 10);
    if (!Number.isInteger(val) || val < 1 || val > 99 || minConf < 0.35) return null;
    return { level: val, confidence: Math.round(minConf * 100) / 100 };
  }

  // Locate the achievement tooltip body by first finding its solid dark-slate header slab
  // (~RGB 44,49,58) and then walking down its unobstructed left/right body margins (~RGB 26,30,33).
  // Full-screen screenshots only search the screen area where the tooltip appears; with `cropped` the
  // whole image is searched, and the header must span most of its width.
  function findTooltipBody(d, W, H, cropped = false) {
    const step = Math.max(2, Math.round(H / 360));
    const gw = Math.floor(W / step);
    const gh = Math.floor(H / step);
    const isHdr = (x, y) => {
      if (x < 0 || y < 0 || x >= W || y >= H) return false;
      const i = (y * W + x) * 4;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      return Math.abs(r - 44) <= 14 && Math.abs(g - 49) <= 14 && Math.abs(b - 58) <= 16 && b >= r;
    };
    const isBody = (x, y) => {
      if (x < 0 || y < 0 || x >= W || y >= H) return false;
      const i = (y * W + x) * 4;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      return Math.abs(r - 25) <= 10 && Math.abs(g - 29) <= 10 && Math.abs(b - 33) <= 10;
    };

    // 1. Find the solid tooltip header slab (full-screen: x in [16%..66% W], y in [8%..88% H])
    const gx0 = cropped ? 0 : Math.floor(gw * 0.16);
    const gx1 = cropped ? gw : Math.floor(gw * 0.66);
    const gy0 = cropped ? 0 : Math.floor(gh * 0.08);
    const gy1 = cropped ? gh : Math.floor(gh * 0.88);
    const minHdrW = Math.max(36, Math.floor(gw * (cropped ? 0.55 : 0.22)));
    let bestHy0 = -1, bestHy1 = -1, bestHx0 = -1, bestHx1 = -1, bestArea = 0;

    // For each row, find longest horizontal run of header pixels (allowing small text cutouts)
    const rowRuns = new Array(gh).fill(null);
    for (let gy = gy0; gy < gy1; gy += 1) {
      const y = gy * step;
      let curS = -1, gap = 0, runStart = -1, runEnd = -1, runLen = 0;
      for (let gx = gx0; gx < gx1; gx += 1) {
        if (isHdr(gx * step, y)) {
          if (curS < 0) curS = gx;
          gap = 0;
        } else if (curS >= 0) {
          gap += 1;
          if (gap > 6) {
            const end = gx - gap;
            if (end - curS > runLen) { runLen = end - curS; runStart = curS; runEnd = end; }
            curS = -1;
            gap = 0;
          }
        }
      }
      if (curS >= 0) {
        const end = gx1 - gap;
        if (end - curS > runLen) { runLen = end - curS; runStart = curS; runEnd = end; }
      }
      if (runLen >= minHdrW) rowRuns[gy] = [runStart, runEnd];
    }

    // Group contiguous header rows into candidate slabs
    let curY = -1;
    for (let gy = 0; gy <= gh; gy += 1) {
      if (gy < gh && rowRuns[gy]) {
        if (curY < 0) curY = gy;
      } else if (curY >= 0) {
        const hSpan = gy - curY;
        if (hSpan >= Math.max(6, Math.floor(gh * 0.03))) {
          const midRun = rowRuns[Math.floor((curY + gy) / 2)];
          const wSpan = midRun[1] - midRun[0];
          const area = hSpan * wSpan;
          // Confirm body background (#1a1e21) appears directly below this header slab
          const checkY = Math.min(H - 2, (gy + 2) * step);
          let bodyHits = 0, bodyTot = 0;
          for (let gx = midRun[0] + 2; gx < midRun[1] - 2; gx += 2) {
            bodyTot += 1;
            if (isBody(gx * step, checkY)) bodyHits += 1;
          }
          if (bodyHits / (bodyTot || 1) >= 0.45 && area > bestArea) {
            bestArea = area;
            bestHy0 = curY;
            bestHy1 = gy;
            bestHx0 = midRun[0];
            bestHx1 = midRun[1];
          }
        }
        curY = -1;
      }
    }
    if (bestHy0 < 0) return null;
    // In full-screen search mode, if the header slab hits the search window boundary, this is
    // likely a cropped tooltip image; let the `cropped = true` pass locate the full box.
    if (!cropped && (bestHx0 <= gx0 + 1 || bestHx1 >= gx1 - 1)) return null;

    // 2. Find exact y0 where the pure body top padding strip begins, then expand x0..x1 along
    //    that unobstructed body padding strip (zero header text, zero icons!).
    //    Several rows are tried because JPEG noise can interrupt any single one, and small
    //    crops have only a few padding pixels above row 1 so we allow tiny 2px noise gaps and
    //    fall back to the header slab bounds if either side stops prematurely.
    const midX = Math.round(((bestHx0 + bestHx1) / 2) * step);
    const hdrX0 = bestHx0 * step;
    const hdrX1 = bestHx1 * step;
    let y0 = bestHy1 * step;
    while (y0 > bestHy0 * step && isBody(midX, y0 - 1)) y0 -= 1;
    while (y0 < H - 1 && !isBody(midX, y0) && y0 < (bestHy1 + 6) * step) y0 += 1;

    let x0 = midX;
    let x1 = midX;
    const maxPadY = Math.min(H - 1, y0 + Math.max(4, Math.min(8, Math.round(H * 0.04))));
    for (let padY = y0; padY <= maxPadY; padY += 1) {
      if (!isBody(midX, padY)) continue;
      let l = midX;
      let gap = 0;
      while (l > 0) {
        if (isBody(l - 1, padY)) { l -= 1; gap = 0; }
        else if (cropped && gap < 2 && l - 2 >= 0 && isBody(l - 2, padY)) { l -= 2; gap += 1; }
        else break;
      }
      let r = midX;
      gap = 0;
      while (r < W - 1) {
        if (isBody(r + 1, padY)) { r += 1; gap = 0; }
        else if (cropped && gap < 2 && r + 2 < W && isBody(r + 2, padY)) { r += 2; gap += 1; }
        else break;
      }
      x0 = Math.min(x0, l);
      x1 = Math.max(x1, r);
    }
    if (x0 > hdrX0 + step * 2) x0 = hdrX0;
    if (x1 < hdrX1 - step * 2) x1 = hdrX1;

    // 3. Walk down unobstructed left & right body margins (both sides must stay inside body!)
    const pad1 = Math.max(3, Math.round((x1 - x0) * 0.009));
    const hasMarginBody = (cx, y) => isBody(cx, y) || isBody(cx - 1, y) || isBody(cx + 1, y);
    let y1 = y0;
    let miss = 0;
    for (let y = y0; y < H - 1; y += 1) {
      if (hasMarginBody(x0 + pad1, y) && hasMarginBody(x1 - pad1, y)) {
        y1 = y;
        miss = 0;
      } else {
        miss += 1;
        if (miss > 10) break;
      }
    }

    if (y1 - y0 < Math.max(cropped ? 36 : 50, Math.round(H * 0.05))) return null;
    return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
  }

  // Find exact tight bounding box of all non-background icon pixels inside a tooltip body.
  function findInnerIconBox(d, W, box, bgTol = 34) {
    const padX = Math.max(4, Math.round(box.w * 0.01));
    const padY = Math.max(4, Math.round(box.h * 0.02));
    const rx0 = box.x0 + padX;
    const rx1 = box.x1 - padX;
    const ry0 = box.y0 + padY;
    const ry1 = box.y1 - padY;
    const isBg = (x, y) => {
      const i = (y * W + x) * 4;
      return Math.abs(d[i] - 24) + Math.abs(d[i + 1] - 29) + Math.abs(d[i + 2] - 34) < bgTol;
    };

    let ix0 = rx1, iy0 = ry1, ix1 = rx0, iy1 = ry0;
    const minRowInk = Math.max(8, Math.floor((rx1 - rx0) * 0.03));
    for (let y = ry0; y < ry1; y += 1) {
      let rowInk = 0;
      let firstX = -1, lastX = -1;
      for (let x = rx0; x < rx1; x += 1) {
        if (!isBg(x, y)) {
          rowInk += 1;
          if (firstX < 0) firstX = x;
          lastX = x;
        }
      }
      if (rowInk >= minRowInk) {
        if (y < iy0) iy0 = y;
        if (y > iy1) iy1 = y;
        if (firstX < ix0) ix0 = firstX;
        if (lastX > ix1) ix1 = lastX;
      }
    }
    if (ix1 <= ix0 || iy1 <= iy0) return null;
    return { x0: ix0, y0: iy0, x1: ix1, y1: iy1, w: ix1 - ix0, h: iy1 - iy0 };
  }

  // Uniformly divide an icon grid bounding box into `cols` x `rows` cells, accounting for inter-cell gap.
  function makeUniformCells(ibox, cols, rows, gapRatioX = 0.14, gapRatioY = 0.14) {
    // Total width = cols * cellW + (cols - 1) * gapW = cellW * (cols + (cols - 1) * gapRatioX)
    const cellW = ibox.w / (cols + (cols - 1) * gapRatioX);
    const stepX = cellW * (1 + gapRatioX);
    const cellH = ibox.h / (rows + (rows - 1) * gapRatioY);
    const stepY = cellH * (1 + gapRatioY);
    const cells = [];
    for (let r = 0; r < rows; r += 1) {
      const y0 = Math.round(ibox.y0 + r * stepY);
      const y1 = Math.round(y0 + cellH);
      for (let c = 0; c < cols; c += 1) {
        const x0 = Math.round(ibox.x0 + c * stepX);
        const x1 = Math.round(x0 + cellW);
        cells.push({ r, c, idx: r * cols + c, x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 });
      }
    }
    return cells;
  }

  // Detect 8x8 Upgrade Points tree on a full-screen Midway screenshot.
  function detectUpgrades(d, W, H) {
    const s = H / 1080;
    const cx = W / 2;
    const isWarmBright = (x, y) => {
      if (x < 0 || y < 0 || x >= W || y >= H) return false;
      const i = (y * W + x) * 4;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      return r > 140 && g > 120 && r >= b + 6;
    };

    // Panorama 1080p reference centers (measured empirically: y0=259, dy=71.5, x0=cx-236, dx=72)
    const baseY0 = 259.0 * s;
    const rowStep = 71.5 * s;
    const baseX0 = cx - 236.0 * s;
    const colStep = 72.0 * s;
    const rad = Math.max(6, Math.round(16 * s));

    // Fine alignment search (±10*s) to absorb minor window chrome / aspect ratio shifts
    let bestShiftX = 0, bestShiftY = 0, bestAlign = -1;
    const maxShift = Math.round(10 * s);
    const stepShift = Math.max(2, Math.round(3 * s));
    for (let sy = -maxShift; sy <= maxShift; sy += stepShift) {
      for (let sx = -maxShift; sx <= maxShift; sx += stepShift) {
        let score = 0;
        for (let r = 0; r < 8; r += 1) {
          const ny = Math.round(baseY0 + r * rowStep + sy);
          for (let col = 0; col < 8; col += 1) {
            const nx = Math.round(baseX0 + col * colStep + sx);
            // Sample 5 points inside node disc
            if (isWarmBright(nx, ny)) score += 2;
            if (isWarmBright(nx - 6, ny)) score += 1;
            if (isWarmBright(nx + 6, ny)) score += 1;
            if (isWarmBright(nx, ny - 6)) score += 1;
            if (isWarmBright(nx, ny + 6)) score += 1;
          }
        }
        if (score > bestAlign) {
          bestAlign = score;
          bestShiftX = sx;
          bestShiftY = sy;
        }
      }
    }

    // If no lit nodes at all, shift stays 0
    if (bestAlign <= 0) { bestShiftX = 0; bestShiftY = 0; }

    const upgrades = {};
    const scores = [];
    for (let r = 0; r < 8; r += 1) {
      const ny = Math.round(baseY0 + r * rowStep + bestShiftY);
      const rowSc = [];
      let lvl = 0;
      for (let col = 0; col < 8; col += 1) {
        const nx = Math.round(baseX0 + col * colStep + bestShiftX);
        let warm = 0, cnt = 0;
        for (let dy = -rad; dy <= rad; dy += 2) {
          for (let dx = -rad; dx <= rad; dx += 2) {
            if (dx * dx + dy * dy > rad * rad) continue;
            if (isWarmBright(nx + dx, ny + dy)) warm += 1;
            cnt += 1;
          }
        }
        const pct = Math.round((warm / (cnt || 1)) * 100);
        rowSc.push(pct);
      }
      // Monotonic from left to right (lit nodes score ~50-75%, unlit/purple score ~0-4%)
      for (let col = 0; col < 8; col += 1) {
        if (rowSc[col] >= 22) lvl = col + 1;
        else break;
      }
      upgrades[UPGRADE_ROW_IDS[r]] = lvl;
      scores.push(rowSc);
    }
    return { upgrades, scores };
  }

  // Detect Antiques inside a tooltip box (2 rows of rectangular 88x64 item icons;
  // column count is typically 13 or 14 depending on resolution / client UI width).
  async function detectAntiques(img, d, W, box, data) {
    const ibox = findInnerIconBox(d, W, box, 26);
    if (!ibox) return { ids: [], count: 0, minScore: 0, error: 'grid_not_found' };
    const refs = await ensureAntiqueRefs(data);
    const H = Math.floor(d.length / (4 * W));

    const evalGrid = (cols, dx, dy) => {
      const cells = makeUniformCells(ibox, cols, 2, 0.14, 0.14);
      const scoreRows = [];
      for (const cell of cells) {
        const x0 = cell.x0 + dx;
        const y0 = cell.y0 + dy;
        const x1 = cell.x1 + dx;
        const y1 = cell.y1 + dy;
        const { w, h } = cell;
        const px = Math.max(2, Math.round(w * 0.14));
        const py = Math.max(2, Math.round(h * 0.14));
        let chromaSum = 0, tot = 0;
        for (let y = Math.max(0, y0 + py); y < Math.min(H, y1 - py); y += 2) {
          for (let x = Math.max(0, x0 + px); x < Math.min(W, x1 - px); x += 2) {
            const i = (y * W + x) * 4;
            chromaSum += Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]);
            tot += 1;
          }
        }
        // Locked tent placeholders are pure gray (~3-5); pale lit icons like Trickster Cloak
        // average ~12-13 after JPEG compression.
        if (chromaSum / (tot || 1) < 10) continue;
        const vec = extractVec(img, x0 + w * 0.08, y0 + h * 0.08, w * 0.84, h * 0.84, 24, false);
        scoreRows.push(refs.map((r) => dot(vec, r.vec)));
      }
      const chosen = greedyAssign(scoreRows);
      const matches = [];
      let totalScore = 0;
      chosen.forEach((j, i) => {
        const score = scoreRows[i][j];
        if (score > 0.35) {
          matches.push({ id: refs[j].id, score });
          totalScore += score;
        }
      });
      // Favor grids whose cell aspect ratio matches Dota 2's 88x64 antique icon (1.375)
      // when match scores are close.
      const cellW = ibox.w / (cols + (cols - 1) * 0.14);
      const cellH = ibox.h / (2 + 0.14);
      const aspectPenalty = Math.abs((cellW / (cellH || 1)) - (88 / 64)) * 1.2;
      return { cols, matches, rank: totalScore - aspectPenalty };
    };

    const coarse = [12, 13, 14, 15].map((cols) => evalGrid(cols, 0, 0));
    coarse.sort((a, b) => b.rank - a.rank);
    let bestGrid = coarse[0];
    // Fine-tune x/y offset on the top two column candidates to absorb 1-2px crop/JPEG edge drift.
    for (const cand of coarse.slice(0, 2)) {
      const cellW = ibox.w / (cand.cols + (cand.cols - 1) * 0.14);
      const cellH = ibox.h / (2 + 0.14);
      const stepX = Math.max(2, Math.round(cellW * 0.06));
      const stepY = Math.max(1, Math.round(cellH * 0.05));
      for (const dx of [-stepX, 0, stepX]) {
        for (const dy of [-stepY, 0, stepY]) {
          if (dx === 0 && dy === 0) continue;
          const res = evalGrid(cand.cols, dx, dy);
          if (res.rank > bestGrid.rank) bestGrid = res;
        }
      }
    }
    const matches = bestGrid ? bestGrid.matches : [];
    return {
      ids: matches.map((m) => m.id),
      count: matches.length,
      minScore: matches.length ? Math.round(Math.min(...matches.map((m) => m.score)) * 1000) / 1000 : 1,
    };
  }

  // Detect Souvenirs inside a tooltip box (12 cols x 16 rows = 184 circular badges) using Monotonic DP.
  async function detectSouvenirs(img, d, W, box, data) {
    const isBg = (x, y) => {
      const i = (y * W + x) * 4;
      return Math.abs(d[i] - 25) + Math.abs(d[i + 1] - 29) + Math.abs(d[i + 2] - 33) < 42;
    };
    // Segment exact 16 row bands and 12 column bands directly inside box (zero pitch drift!)
    const yBands = [];
    let inB = false, bs = 0;
    const minRowInk = Math.max(20, Math.floor(box.w * 0.04));
    const minBand = Math.max(18, Math.floor(box.w * 0.032));
    for (let y = box.y0 + 2; y < box.y1 - 2; y += 1) {
      let cnt = 0;
      for (let x = box.x0 + 8; x < box.x1 - 8; x += 2) if (!isBg(x, y)) cnt += 1;
      if (cnt * 2 >= minRowInk && !inB) { inB = true; bs = y; }
      else if (cnt * 2 < minRowInk && inB) { inB = false; if (y - bs >= minBand) yBands.push([bs, y]); }
    }
    if (inB && box.y1 - 2 - bs >= minBand) yBands.push([bs, box.y1 - 2]);

    const xBands = [];
    inB = false;
    const sampleRows = Math.min(7, yBands.length);
    for (let x = box.x0 + 6; x < box.x1 - 6; x += 1) {
      let cnt = 0;
      for (let r = 0; r < sampleRows; r += 1) {
        const [ry0, ry1] = yBands[r];
        for (let y = ry0 + 4; y < ry1 - 4; y += 2) if (!isBg(x, y)) cnt += 1;
      }
      if (cnt >= sampleRows * 3 && !inB) { inB = true; bs = x; }
      else if (cnt < sampleRows * 3 && inB) { inB = false; if (x - bs >= minBand) xBands.push([bs, x]); }
    }
    if (inB && box.x1 - 6 - bs >= minBand) xBands.push([bs, box.x1 - 6]);

    let cells = [];
    if (xBands.length === 12 && yBands.length >= 15) {
      for (let r = 0; r < yBands.length; r += 1) {
        const [y0, y1] = yBands[r];
        for (let c = 0; c < 12; c += 1) {
          const [x0, x1] = xBands[c];
          cells.push({ r, c, idx: r * 12 + c, x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 });
        }
      }
    } else {
      const ibox = findInnerIconBox(d, W, box, 40);
      if (!ibox) return { ids: [], count: 0, minScore: 0, error: 'grid_not_found' };
      cells = makeUniformCells(ibox, 12, 16, 0.32, 0.32);
    }
    const refs = await ensureSouvenirRefs(data);
    const litRows = [];
    for (const cell of cells) {
      if (cell.idx >= refs.length) continue;
      const { x0, y0, x1, y1, w, h } = cell;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const rad = Math.min(w, h) * 0.36;
      let satSum = 0, satHigh = 0, pxCnt = 0;
      for (let y = Math.floor(cy - rad); y <= Math.ceil(cy + rad); y += 2) {
        for (let x = Math.floor(cx - rad); x <= Math.ceil(cx + rad); x += 2) {
          if ((x - cx) ** 2 + (y - cy) ** 2 > rad * rad) continue;
          const i = (y * W + x) * 4;
          const ch = Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]);
          satSum += ch;
          if (ch > 22) satHigh += 1;
          pxCnt += 1;
        }
      }
      const isLit = (satSum / (pxCnt || 1)) > 11 || (satHigh / (pxCnt || 1)) > 0.14;
      if (!isLit) continue;
      const side = Math.min(w, h);
      const m = side * 0.15;
      const vec = extractVec(img, cx - side / 2 + m, cy - side / 2 + m, side - 2 * m, side - 2 * m, 24, true);
      litRows.push(refs.map((r) => dot(vec, r.vec)));
    }
    const chosen = assignOrdered(litRows, refs, ['id', 'name', 'nameEn']);
    const scores = chosen.map((j, i) => litRows[i][j]);
    return {
      ids: chosen.map((j) => refs[j].id),
      count: chosen.length,
      minScore: scores.length ? Math.round(Math.min(...scores) * 1000) / 1000 : 1,
    };
  }

  // Detect Heroes (mode='heroes' for 22 unlockable + 9 starters; mode='heroes5' for 31 Diff 5+ cleared).
  async function detectHeroTooltip(img, d, W, H, box, data, mode) {
    const cache = await ensureHeroRefs(data);
    const refs = mode === 'heroes' ? cache.heroUnlockRefs : cache.heroRefs;
    const maxItems = refs.length;

    // The 15-column grid keeps fixed proportions to the tooltip width, so place cells directly instead of
    // measuring icon ink: the last row can hold a single icon, which is easy to miss.
    const side = box.w * 0.0506;
    const pitch = box.w * 0.064;
    const centers = Array.from({ length: maxItems }, (_, k) => [
      box.x0 + box.w * 0.0496 + (k % 15) * pitch,
      box.y0 + box.w * 0.0445 + Math.floor(k / 15) * pitch,
    ]);

    const lit = centers.filter(([cx, cy]) => {
      let satSum = 0, pxCnt = 0;
      for (let y = Math.round(cy - side / 2) + 2; y < Math.min(H, cy + side / 2 - 2); y += 2) {
        for (let x = Math.round(cx - side / 2) + 2; x < Math.min(W, cx + side / 2 - 2); x += 2) {
          const i = (y * W + x) * 4;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (Math.abs(r - 24) + Math.abs(g - 29) + Math.abs(b - 34) < 30) continue;
          satSum += Math.max(r, g, b) - Math.min(r, g, b);
          pxCnt += 1;
        }
      }
      // Locked icons are pure gray (~2-4); the palest lit icon, Mirana, averages ~13.
      return pxCnt >= 12 && satSum / pxCnt > 8;
    });

    // Fine-tune the vertical offset: the detected body top can be off by a pixel or two.
    let litRows = [];
    let bestFit = -1;
    for (let shift = -0.003; shift <= 0.0031; shift += 0.0015) {
      const rows = lit.map(([cx, cy]) => {
        const vec = extractVec(img, cx - side / 2, cy - side / 2 + shift * box.w, side, side, 22, false);
        return refs.map((r) => dot(vec, r.vec));
      });
      const fit = rows.reduce((sum, row) => sum + Math.max(...row), 0) / (rows.length || 1);
      if (fit > bestFit) { bestFit = fit; litRows = rows; }
    }
    if (lit.length && bestFit < 0.5) return { ids: [], litInTooltip: 0, minScore: 0, error: 'grid_not_found' };

    const chosen = assignOrdered(litRows, refs, ['name', 'nameEn']);
    const matchedIds = chosen.map((j) => refs[j].id);
    const scores = chosen.map((j, i) => litRows[i][j]);
    const finalIds = mode === 'heroes'
      ? Array.from(new Set([...STARTER_HERO_IDS, ...matchedIds]))
      : matchedIds;

    return {
      ids: finalIds,
      litInTooltip: matchedIds.length,
      minScore: scores.length ? Math.round(Math.min(...scores) * 1000) / 1000 : 1,
    };
  }

  // Classify screenshot automatically using tooltip body geometry (zero language dependency).
  function classifyScreenshot(d, W, H, box) {
    if (!box) return 'upgrades';
    const ratio = box.h / (box.w || 1);
    if (ratio > 0.65) return 'souvenirs';
    if (ratio > 0.175) return 'heroes5';
    // Distinguish 15x2 hero icons (square ~1:1 cells, ratio ~0.135..0.165) vs 13x2 antiques (88x64 rect, wider box)
    const ibox = findInnerIconBox(d, W, box, 28);
    if (ibox) {
      // Check row 2 between 56%..82% width: antiques fill row 2 with icons/gray tents through
      // at least 12/14 (~85%) of the grid (whether 13-col or 14-col), while 22-hero tooltips
      // leave cols 8..15 (~47%..100%) of row 2 completely empty.
      const rx0 = Math.floor(ibox.x0 + ibox.w * 0.56);
      const rx1 = Math.floor(ibox.x0 + ibox.w * 0.82);
      const ry0 = Math.floor(ibox.y0 + ibox.h * 0.55);
      const ry1 = Math.floor(ibox.y1 - 4);
      let ink = 0, tot = 0;
      for (let y = ry0; y < ry1; y += 2) {
        for (let x = rx0; x < rx1; x += 2) {
          const i = (y * W + x) * 4;
          if (Math.abs(d[i] - 24) + Math.abs(d[i + 1] - 29) + Math.abs(d[i + 2] - 34) >= 24) ink += 1;
          tot += 1;
        }
      }
      if (ink / (tot || 1) > 0.22) return 'antiques';
      return 'heroes';
    }
    return ratio < 0.125 ? 'antiques' : 'heroes';
  }

  async function analyzeScreenshot(img, data, hintSlot) {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth || img.width;
    c.height = img.naturalHeight || img.height;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const W = c.width;
    const H = c.height;
    const d = ctx.getImageData(0, 0, W, H).data;

    const box = findTooltipBody(d, W, H) || findTooltipBody(d, W, H, true);
    // A crop of the tooltip has no difficulty shield, and red icons could be mistaken for one.
    const isCrop = Boolean(box) && box.w > W * 0.55;
    const diff = isCrop ? null : detectDifficulty(img, d, W, H);
    const slot = hintSlot || classifyScreenshot(d, W, H, box);
    const result = {
      slot,
      difficulty: diff ? diff.level : null,
      difficultyConf: diff ? diff.confidence : null,
    };

    if (slot === 'upgrades') {
      const u = detectUpgrades(d, W, H);
      // Upgrades are the fallback guess, so without a hint require a landscape screen with something lit.
      const hasProgress = Boolean(diff) || Object.values(u.upgrades).some((lvl) => lvl > 0);
      if (!hintSlot && (W <= H || !hasProgress)) {
        result.slot = null;
        result.error = 'target_not_found';
      } else {
        result.upgrades = u.upgrades;
        result.upgradeScores = u.scores;
      }
    } else if (slot === 'heroes' || slot === 'heroes5') {
      if (!box) {
        result.error = 'tooltip_not_found';
      } else {
        const h = await detectHeroTooltip(img, d, W, H, box, data, slot);
        if (slot === 'heroes') result.heroes = h.ids;
        else result.heroes5 = h.ids;
        result.litInTooltip = h.litInTooltip;
        result.minScore = h.minScore;
        if (h.error) result.error = h.error;
      }
    } else if (slot === 'antiques') {
      if (!box) {
        result.error = 'tooltip_not_found';
      } else {
        const a = await detectAntiques(img, d, W, box, data);
        result.antiques = a.ids;
        result.minScore = a.minScore;
        if (a.error) result.error = a.error;
      }
    } else if (slot === 'souvenirs') {
      if (!box) {
        result.error = 'tooltip_not_found';
      } else {
        const s = await detectSouvenirs(img, d, W, box, data);
        result.souvenirs = s.ids;
        result.minScore = s.minScore;
        if (s.error) result.error = s.error;
      }
    }

    return result;
  }

  window.MidwayScreenshotImport = {
    EXAMPLE_URLS,
    STARTER_HERO_IDS,
    analyzeScreenshot,
  };
})();
