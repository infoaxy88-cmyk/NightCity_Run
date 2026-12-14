/* Procedural pixel-art backdrops: one scene per place, seeded so every scene looks different. */
const ART = (function () {
  const W = 224, H = 126;
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const mulberry = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  function theme(loc, title) {
    const s = (loc + " " + title).toLowerCase();
    const l = loc.toLowerCase();
    const has = (re) => re.test(s);
    if (/^net\b|nel net|architettura/.test(l)) return "net";
    if (/^officina/.test(l)) return "workshop";
    if (/facciata del teatro|^teatro hanami$|teatro hanami, ingresso/.test(l)) return "hanami";
    if (has(/teatro|palcoscenico|platea|retropalco|camerino|foyer|sipario|ballatoio|biglietteria/) && !/tetto/.test(l)) return "theater";
    if (has(/clinica|istituto aster, (atrio|ala|corridoio|piano|giardino)|terapie|stanza 17/)) return "clinic";
    if (has(/metro|stazione del molo|treno|vagone|binario/)) return "metro";
    if (/^faro, molo|^molo 17|vicino al molo 17/.test(l)) return "faro";
    if (/faro, (interno|sesto)/.test(l)) return "interior";
    if (/rooftop bar/.test(l)) return "rooftopbar";
    if (/attico kessler/.test(l)) return "penthouse";
    if (has(/tetto|eliporto|terrazza|cornicione|facciata|ponte del mercato|rooftop|cieli di/)) return "rooftop";
    if (has(/magazzino|hangar|caveau|dormitor|sottosuolo|tunnel|sala controllo|corridoio|scala|vano|cantina|seminterrato|rifugio|cucina|ufficio|attico|ala privata|ingresso di servizio/)) return "interior";
    if (has(/molo 9|vicoli del molo/)) return "harbor9";
    if (has(/torre|lobby|redwood|kessler|galleria|piano \d|corporate|downtown|salone|boutique|ostrander|cancello della torre|ascensore/)) return "tower";
    if (has(/scogliera|pacifica|spiaggia|lungomare|porticciolo|costa|pescator|molo vecchio|sentiero|istituto aster/)) return "seaside";
    if (has(/badlands|deserto|duna|pozzo|aurora|santo domingo|campo/)) return "desert";
    if (has(/molo|porto|container|banchina|gru|watson/)) return "harbor";
    return "street";
  }
  function draw(canvas, chapter, id, loc, title) {
    const th = theme(loc || "", title || "");
    const R = mulberry(hash(chapter + ":" + id + ":" + th));
    const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
    const ctx = canvas.getContext("2d");
    canvas.width = W * 4; canvas.height = H * 4; ctx.setTransform(4, 0, 0, 4, 0, 0);
    const halos = [];
    const dawn = /alba/i.test(loc);
    const rims = [];
    const BIGFIG = ["street", "harbor", "harbor9", "rooftop", "rooftopbar", "tower", "seaside", "faro", "hanami", "desert"].includes(th);
    const px = (x, y, w, h, c, a) => { ctx.globalAlpha = a == null ? 1 : a; ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); ctx.globalAlpha = 1; };
    const NEON = ["#ff2e88", "#38e1ff", "#a64bff", "#ff5a3c", "#3cffb0"];
    const neon = () => NEON[ri(0, 4)];
    const glow = (x, y, w, h, c) => { halos.push([(x + w / 2) * 4, (y + h / 2) * 4, Math.max(w, h) * 5 + 20, c, .3]); px(x - 3, y - 3, w + 6, h + 6, c, .08); px(x - 1, y - 1, w + 2, h + 2, c, .18); px(x, y, w, h, c); };
    // sky bands
    const skyTop = dawn ? ["#241a4a", "#8a3a6c", "#ff9a6a"] : { desert: ["#1b1030", "#3b1a45", "#6b2a4a"], clinic: ["#0b1830", "#12305a", "#1f4a7a"], theater: ["#12060c", "#2a0b16", "#3a1020"], net: ["#04050f", "#0b1030", "#14104a"] }[th] || ["#070a1c", "#121648", "#2a1a5c"];
    if (dawn) { /* palette already set */ }
    const bands = 14;
    for (let i = 0; i < bands; i++) {
      const t = i / (bands - 1), c = t < .5 ? skyTop[0] : t < .8 ? skyTop[1] : skyTop[2];
      px(0, i * (H * .8 / bands), W, H * .8 / bands + 1, c);
      px(0, i * (H * .8 / bands), W, H * .8 / bands + 1, skyTop[2], t * .35);
    }
    px(0, H * .8, W, H * .2, skyTop[0]);
    // stars / moon / clouds
    if (!["interior", "theater", "net", "workshop", "clinic", "metro", "penthouse"].includes(th)) {
      for (let i = 0; i < 26; i++) px(ri(0, W), ri(0, 40), 1, 1, "#9fb0ff", .5);
      if (!dawn && R() < .75) { const mx = ri(20, W - 30), my = ri(8, 30), mr = th === "desert" ? 15 : ri(7, 10); halos.push([mx * 4, my * 4, mr * 14, "#9fb4ff", .22]); for (let y = -mr; y <= mr; y++) for (let x = -mr; x <= mr; x++) if (x * x + y * y <= mr * mr) px(mx + x, my + y, 1, 1, x * x + y * y > (mr - 2) * (mr - 2) ? "#cfd8ff" : "#aebbe8", .85); }
      for (let i = 0; i < 6; i++) { const cx = ri(-10, W), cy = ri(4, 48), cw = ri(30, 80); for (let k = 0; k < cw; k += 2) px(cx + k, cy + Math.sin(k / 7 + i) * 2, 3, 2, "#2a2f66", .35); }
    }
    // skyline layers
    const skyline = (base, hMin, hMax, col, litChance, step) => {
      let x = -4;
      while (x < W) {
        const w = ri(8, 18), h = ri(hMin, hMax);
        px(x, base - h, w, h + 2, col); rims.push([x, base - h, w, col]);
        if (R() < .3) px(x + w / 2 - 1, base - h - ri(3, 8), 2, ri(3, 8), col);
        for (let wy = base - h + 3; wy < base - 2; wy += step) for (let wx = x + 2; wx < x + w - 2; wx += 3) if (R() < litChance) px(wx, wy, 1, 1, R() < .15 ? "#ff9a3c" : "#ffd98a", .75);
        x += w + ri(0, 2);
      }
    };
    const horizon = th === "street" ? 84 : 82;
    const cityThemes = ["street", "harbor", "harbor9", "hanami", "rooftop", "rooftopbar", "penthouse", "tower", "seaside"];
    if (cityThemes.includes(th) && th !== "desert") {
      skyline(horizon - 10, 14, 40, "#0b0d2a", .12, 4);
      skyline(horizon - 2, 20, th === "tower" ? 62 : 52, "#0a0b20", .22, 3);
    }
    // theme-specific scene
    const figure = (x, y, s) => { if (BIGFIG) return; px(x - 2 * s, y - 9 * s, 4 * s, 4 * s, "#0a0a12"); px(x - 3 * s, y - 6 * s, 6 * s, 9 * s, "#0a0a12"); px(x - s, y - 6 * s, 2 * s, 2 * s, "#8a1e30"); px(x - 3 * s, y + 3 * s, 2 * s, 5 * s, "#0a0a12"); px(x + s, y + 3 * s, 2 * s, 5 * s, "#0a0a12"); };
    const car = (x, y) => { px(x, y, 12, 3, "#14142e"); px(x + 2, y - 2, 7, 2, "#1d1d44"); px(x - 1, y + 1, 2, 1, "#ff2e88"); px(x + 11, y + 1, 2, 1, "#38e1ff", .9); px(x - 8, y + 1, 7, 1, "#ff2e88", .2); };
    const signs = (n, yMin, yMax) => { for (let i = 0; i < n; i++) { const sx = ri(4, W - 10), sy = ri(yMin, yMax), sw = ri(3, 6), sh = ri(10, 24), c = neon(); glow(sx, sy, sw, sh, c); for (let k = 0; k < sh; k += 4) px(sx + 1, sy + k + 1, sw - 2, 1, "#0a0a16", .55); } };
    const hologram = (x, y, w, h, c) => { px(x - 2, y - 2, w + 4, h + 4, c, .12); px(x, y, w, h, "#10104a"); const cx = x + w / 2, cy = y + h * .4; for (let yy = -h * .3; yy < h * .3; yy++) for (let xx = -w * .22; xx < w * .22; xx++) if ((xx / (w * .22)) ** 2 + (yy / (h * .3)) ** 2 < 1 && ((xx + yy) & 1) === 0) px(cx + xx, cy + yy, 1, 1, c, .8); px(cx - w * .3, cy + h * .3, w * .6, h * .22, c, .45); for (let k = 0; k < h; k += 3) px(x, y + k, w, 1, "#000", .15); };
    const wetGround = (y, c) => { px(0, y, W, H - y, "#06060f"); for (let i = 0; i < 40; i++) { const rx = ri(0, W), ry = ri(y + 1, H - 1); px(rx, ry, ri(6, 22), 1, c(), .28); } };
    if (th === "street") {
      signs(ri(5, 8), 24, 70);
      hologram(ri(60, 120), ri(12, 24), 36, 56, R() < .5 ? "#b05bff" : "#38e1ff");
      for (let i = 0; i < ri(2, 4); i++) car(ri(10, W - 20), ri(8, 36));
      px(0, horizon + 6, W, 3, "#101030"); for (let x = 0; x < W; x += 12) px(x, horizon + 4, 2, 6, "#080814");
      wetGround(horizon + 9, neon);
      for (let i = 0; i < ri(5, 9); i++) { const cx = ri(8, W - 8), cy = horizon + ri(14, 30); if (R() < .45) px(cx - 4, cy - 12, 9, 2, neon(), .8); px(cx - 2, cy - 10, 4, 14, "#07070e"); }
      figure(ri(30, 70), horizon + 28, 2);
    } else if (th === "harbor") {
      px(0, horizon, W, H - horizon, "#050a1e"); for (let i = 0; i < 50; i++) px(ri(0, W), ri(horizon + 1, H - 1), ri(8, 30), 1, ["#ff9a3c", "#38e1ff", "#ff2e88"][ri(0, 2)], .22);
      for (let i = 0; i < ri(2, 4); i++) { const gx = ri(20, W - 40); px(gx, horizon - 52, 3, 54, "#1c1c46"); px(gx - 18, horizon - 52, 38, 3, "#1c1c46"); px(gx + 20, horizon - 52, 1, 20, "#1c1c46"); px(gx - 18, horizon - 50, 2, 2, "#ff2e88"); }
      px(ri(4, 40), horizon - 22, ri(60, 90), 20, "#080a1e"); px(ri(10, 60), horizon - 30, 8, 10, "#080a1e");
      const wx = ri(120, 170); px(wx, horizon - 30, 56, 32, "#0b0b1e"); px(wx + 10, horizon - 22, 20, 22, "#ff9a3c", .9); px(wx + 6, horizon - 26, 28, 4, "#ff9a3c", .15); glow(wx + 36, horizon - 28, 12, 8, "#ff2e88");
      px(0, horizon + 18, W, 10, "#0b0b1c"); px(0, horizon + 18, W, 1, "#38e1ff", .3);
      figure(ri(60, 100), horizon + 30, 2);
    } else if (th === "rooftop") {
      signs(ri(4, 6), 26, 60); hologram(ri(70, 130), 14, 34, 52, "#38e1ff");
      for (let i = 0; i < 3; i++) car(ri(10, W - 20), ri(6, 34));
      px(0, horizon + 20, W, H - horizon - 20, "#06060f"); px(0, horizon + 20, W, 3, "#1a1a3a"); for (let x = 0; x < W; x += 9) px(x, horizon + 12, 1, 12, "#14142c");
      px(ri(120, 190), horizon - 8, 1, 30, "#0a0a1c"); glow(ri(120, 190), horizon - 12, 2, 2, "#ff2e88");
      figure(ri(20, 60), horizon + 32, 2);
    } else if (th === "tower") {
      const tx = ri(110, 150), tw = ri(36, 50); px(tx, 4, tw, horizon, "#0a0c28"); for (let y = 8; y < horizon - 4; y += 3) for (let x = tx + 3; x < tx + tw - 3; x += 3) if (R() < .55) px(x, y, 1, 1, R() < .2 ? "#ff9a3c" : "#9fe9ff", .75);
      glow(tx + tw / 2 - 5, 12, 10, 10, "#ff2e88"); px(tx + tw / 2 - 1, 15, 2, 4, "#0a0c28");
      for (let k = 0; k < 3; k++) { const bx = ri(20, 100); px(bx, 0, 3, horizon, "#a8e8ff", .05); px(bx - 4, 0, 11, horizon, "#a8e8ff", .03); }
      hologram(ri(14, 60), 20, 28, 44, "#b05bff"); car(ri(30, 140), ri(14, 30));
      px(0, horizon + 4, W, H - horizon - 4, "#07071a"); for (let x = 0; x < W; x += 14) px(x, horizon + 6, 1, 20, "#1c1c44");
      figure(ri(30, 90), horizon + 30, 2);
    } else if (th === "metro") {
      px(0, 0, W, H, "#06070f"); const vx = W / 2 + ri(-20, 20), vy = 60;
      for (let i = 0; i < 28; i++) { const t = i / 27; px(vx - 90 * t * 1.4, vy - 52 * t * 1.2, 2, 2, "#38e1ff", .05 + .55 * (1 - t)); }
      for (let i = 0; i < 11; i++) { const t = i / 10, hh = 6 + t * 56, ww = 4 + t * 96; px(vx - ww, vy - hh, ww * 2, 1 + t * 2, "#0f1030"); px(vx - ww, vy + hh * .7, ww * 2, 1 + t * 2, "#0f1030"); px(vx - ww + 2, vy - hh + 3, 4, 1 + t, R() < .5 ? "#38e1ff" : "#ff2e88", .55); }
      px(vx - 5, vy - 4, 10, 8, "#fff7c8", .85); px(vx - 12, vy - 10, 24, 20, "#fff7c8", .08);
      for (let i = 0; i < 8; i++) px(vx - 80 + i * 22, 108 + i, 14, 1, "#38e1ff", .25);
      figure(ri(30, 60), 116, 2);
    } else if (th === "interior") {
      px(0, 0, W, H, "#07080f"); for (let i = 0; i < 8; i++) px(ri(0, W), 0, 2, ri(30, 90), "#38e1ff", .08);
      const lx = ri(60, 160); px(lx, 14, 40, 3, "#ffb25a"); px(lx - 18, 17, 76, 70, "#ffb25a", .06); px(lx - 8, 17, 56, 40, "#ffb25a", .07);
      for (let i = 0; i < ri(5, 9); i++) { const bx = ri(0, W - 24), bw = ri(12, 26), bh = ri(10, 28); px(bx, 96 - bh, bw, bh, "#0c0d1c"); px(bx, 96 - bh, bw, 1, "#2a2a5a"); if (R() < .3) px(bx + 3, 98 - bh, 3, 1, neon(), .9); }
      px(0, 96, W, 30, "#05050c"); for (let i = 0; i < 14; i++) px(ri(0, W), ri(98, 124), ri(10, 30), 1, "#ffb25a", .12);
      figure(ri(20, 70), 112, 2);
    } else if (th === "clinic") {
      px(0, 0, W, H, "#0a1a30"); for (let i = 0; i < 5; i++) px(0, 10 + i * 20, W, 1, "#7fd8ff", .06);
      const fx = ri(10, 80); px(fx, 12, 90, 66, "#0b2848"); px(fx + 2, 14, 86, 62, "#173f72"); for (let k = 0; k < 4; k++) px(fx + 2 + k * 22, 14, 1, 62, "#0a1a30");
      for (let y = 16; y < 76; y++) px(fx + 3, y, 84, 1, "#23609a", .15 + (y - 16) / 220);
      px(fx + 52, 36, 18, 12, "#7fd8ff", .2); px(0, 80, W, 46, "#07101e"); px(0, 80, W, 1, "#7fd8ff", .4);
      for (let i = 0; i < 5; i++) px(ri(90, W - 20), ri(40, 76), 6, 30, "#10243f");
      for (let i = 0; i < 6; i++) px(ri(110, W - 8), ri(30, 78), 1, 1, "#7fd8ff", .8);
      figure(ri(110, 170), 112, 2);
    } else if (th === "theater") {
      px(0, 0, W, H, "#12060c");
      for (let x = 0; x < W; x += 6) { const sh = 2 + Math.sin(x / 9) * 2; px(x, 0, 5, 76 + sh, x % 12 < 6 ? "#7c1020" : "#5c0b18"); }
      px(60, 0, 90, 76, "#05030a"); for (let i = 0; i < 20; i++) px(ri(60, 150), ri(0, 70), 1, 1, "#ffd98a", .5);
      const cx = ri(90, 130); px(cx - 5, 0, 10, 6, "#ffe6a8"); for (let y = 6; y < 100; y++) { const w = 5 + (y - 6) * .45; px(cx - w, y, w * 2, 1, "#ffe6a8", .035); }
      px(0, 96, W, 30, "#0a0408"); for (let x = 0; x < W; x += 14) px(x, 100, 10, 10, "#240a14");
      px(ri(80, 130), 98, 10, 2, "#ffe6a8", .6);
      figure(ri(20, 50), 114, 2);
    } else if (th === "desert") {
      for (let i = 0; i < 16; i++) { const t = i / 15; px(0, horizon - 20 + i * 2, W, 2, "#ff7a3c", .02 + t * .08); }
      for (let layer = 0; layer < 3; layer++) { const col = ["#2a1238", "#1a0c2a", "#0e0718"][layer], base = horizon + layer * 8; for (let x = 0; x < W; x++) px(x, base - 6 + Math.sin(x / (22 - layer * 5) + layer * 3 + R()) * (6 + layer * 2), 1, 60, col); }
      for (let i = 0; i < 3; i++) { const sx = ri(8, W - 20); px(sx, horizon - 22, 1, 24, "#09050f"); px(sx - 4, horizon - 22, 9, 1, "#09050f"); px(sx - 4, horizon - 20, 9, 1, "#09050f"); }
      const bx = ri(110, 170); px(bx, horizon - 12, 26, 12, "#0b0614"); px(bx + 3, horizon - 9, 4, 3, "#ffb25a"); px(bx + 14, horizon - 9, 4, 3, "#ffb25a");
      for (let i = 0; i < 30; i++) px(ri(0, W), ri(horizon - 10, H), ri(8, 24), 1, "#ff9a5a", .08);
      px(0, horizon + 32, W, H, "#0a0614"); figure(ri(30, 80), horizon + 38, 2);
    } else if (th === "seaside") {
      px(0, horizon + 4, W, H - horizon, "#050a1e"); for (let i = 0; i < 60; i++) px(ri(0, W), ri(horizon + 5, H - 1), ri(6, 26), 1, ["#38e1ff", "#a64bff", "#ff2e88"][ri(0, 2)], .18);
      for (let x = 0; x < 100; x++) px(x, horizon - 14 + Math.sin(x / 11) * 5 + x * .12, 1, 60, "#0a0810");
      const lx = ri(130, 190); px(lx, horizon - 56, 9, 56, th === "lighthouse" ? "#14143a" : "#0b0b1c"); px(lx - 2, horizon - 60, 13, 5, "#0b0b1c"); glow(lx + 2, horizon - 58, 5, 3, "#fff2a8");
      for (let k = 0; k < 70; k++) px(lx + 5 - k * 2.4, horizon - 58 + k * .12, 2.4, 3 + k * .12, "#fff2a8", .035);
      figure(ri(14, 40), horizon + 22, 2);
    } else if (th === "net") {
      px(0, 0, W, H, "#04050f"); const hy = 66;
      for (let i = 0; i < 18; i++) { const t = i / 17, y = hy + t * t * 60; px(0, y, W, 1, "#38e1ff", .1 + t * .45); }
      for (let i = -14; i <= 14; i++) { for (let k = 0; k < 40; k++) { const t = k / 39; px(W / 2 + i * (4 + t * 22), hy + t * t * 60, 1, 2, "#a64bff", .15 + t * .5); } }
      for (let i = 0; i < ri(8, 14); i++) { const cx = ri(6, W - 20), cw = ri(5, 14), chh = ri(18, 58), c = ["#38e1ff", "#ff2e88", "#a64bff"][ri(0, 2)]; px(cx, hy - chh, cw, chh, c, .12); px(cx, hy - chh, cw, 1, c, .9); px(cx, hy - chh, 1, chh, c, .5); for (let y = hy - chh + 3; y < hy - 2; y += 4) px(cx + 2, y, cw - 4, 1, c, .35); }
      px(W / 2 - 18, 6, 36, 36, "#38e1ff", .06); for (let i = 0; i < 40; i++) px(ri(0, W), ri(0, hy), 1, 1, "#9fe9ff", .6);
    }
    // ---------- fine pass at native resolution (448x252) ----------
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    const NW = W * 2, NH = H * 2, HZ = 164;
    const p1 = (x, y, w, h, c, a) => px(x, y, w, h, c, a);
    const nglow = (x, y, w, h, c) => { halos.push([(x + w / 2) * 2, (y + h / 2) * 2, Math.max(w, h) * 4 + 30, c, .35]); p1(x - 6, y - 6, w + 12, h + 12, c, .06); p1(x - 3, y - 3, w + 6, h + 6, c, .12); p1(x, y, w, h, c); };
    const GL = [[0,1,0,1,1,0],[1,1,1,0,1,1],[1,0,1,1,0,1],[0,1,1,1,1,0],[1,0,0,1,0,1]];
    // pseudo-kanji: a few strokes in an 8x8 cell
    const glyph = (x, y, c, sc) => { const n = ri(3, 5); for (let k = 0; k < n; k++) { const hz = R() < .5, o = ri(0, 5), l = ri(4, 8); if (hz) p1(x, y + o * sc, l * sc, sc, c); else p1(x + o * sc, y, sc, l * sc, c); } p1(x + 3 * sc, y + 3 * sc, sc * 2, sc * 2, c); };
    const vsign = (x, y, n, c) => { p1(x - 4, y - 4, 22, n * 14 + 8, "#0a0a18"); p1(x - 4, y - 4, 22, 1, c); p1(x - 4, y + n * 14 + 3, 22, 1, c); p1(x - 5, y - 5, 24, n * 14 + 10, c, .12); for (let k = 0; k < n; k++) glyph(x + 1, y + k * 14, c, 1.4); };
    const bigFigure = (x, y, s) => {
      const k = "#07070f", ed = "#1d2350";
      p1(x - 4 * s, y - 20 * s, 8 * s, 8 * s, k); p1(x - 5 * s, y - 22 * s, 10 * s, 3 * s, k);          // head + hair
      p1(x - 4 * s, y - 12 * s, 8 * s, 2 * s, "#3a1620");                                                    // neck/collar light
      p1(x - 8 * s, y - 11 * s, 16 * s, 20 * s, k); p1(x - 9 * s, y - 10 * s, 2 * s, 16 * s, k); p1(x + 7 * s, y - 10 * s, 2 * s, 16 * s, k);
      p1(x - 8 * s, y - 11 * s, 16 * s, 1, ed); p1(x - 9 * s, y - 10 * s, 1, 16 * s, ed);                   // rim light
      p1(x - 6 * s, y + 9 * s, 5 * s, 12 * s, k); p1(x + 1 * s, y + 9 * s, 5 * s, 12 * s, k);               // legs
      for (let i = 0; i < 9; i++) { const w = [2,4,3,5,3,2,4,2,1][i]; p1(x - w * s / 1.2, y - 8 * s + i * s * .9, w * s / 1.1, s, "#c4162a", .9); } // red dragon mark on the jacket
      p1(x - 3 * s, y - 9 * s, 2 * s, s, "#ff4a5a"); p1(x - 2 * s, y - 6 * s, s, s, "#ff4a5a");
    };
    const lantern = (x, y, c) => { halos.push([x * 2, (y + 6) * 2, 60, c, .35]); p1(x, y - 10, 1, 10, "#0a0a14"); p1(x - 4, y, 9, 12, c); p1(x - 5, y + 1, 11, 10, c, .35); p1(x - 3, y + 2, 7, 1, "#fff0c0", .7); p1(x - 14, y - 8, 29, 34, c, .06); };
    const reflect = (x0, x1, y0, c, n, len) => { for (let i = 0; i < n; i++) { const x = ri(x0, x1); p1(x, y0 + ri(0, 6), 1, ri(4, len), c, .12 + R() * .3); } };
    const umbrellas = (yb) => { for (let i = 0; i < 9; i++) { const x = ri(12, NW - 30), uc = ["#ff2e88", "#38e1ff", "#a64bff", "#12122c", "#12122c"][ri(0, 4)]; for (let k = 0; k < 8; k++) { const w = 10 - Math.abs(k - 4) * 2 + 4; p1(x - w / 2 + 7, yb + k, w, 1, uc, .95); } p1(x + 7, yb + 8, 1, 12, "#050509"); p1(x + 4, yb + 12, 7, 18, "#07070f"); p1(x + 5, yb + 6, 5, 6, "#050509"); } };
    const crane = (gx, base, hh, col) => { p1(gx, base - hh, 4, hh, col); p1(gx + 22, base - hh + 4, 3, hh - 4, col); p1(gx - 50, base - hh, 100, 4, col); for (let k = 0; k < 22; k++) p1(gx + 4 + k, base - hh + 4 + k * ((hh - 8) / 22), 1, 2, col); for (let k = 0; k < 30; k++) p1(gx - 50 + k * 1.6, base - hh + 4 + k * .5, 1, 3, col, .8); p1(gx - 48, base - hh - 4, 3, 3, "#ff2a3a"); p1(gx + 46, base - hh - 4, 3, 3, "#ff2a3a"); p1(gx + 1, base - hh - 5, 3, 3, "#ffd36a"); };
    const lamp = (x, y, w, c) => { p1(x - w, y, w * 2, 4, c); p1(x - w * 1.6, y + 4, w * 3.2, 60, c, .05); p1(x - w * 1.1, y + 4, w * 2.2, 60, c, .06); };

    if (th === "harbor9") {
      // sea + quay
      p1(0, HZ, NW, NH - HZ, "#04081a");
      for (let i = 0; i < 90; i++) p1(ri(0, 210), ri(HZ + 2, NH - 1), ri(10, 40), 1, ["#38e1ff", "#a64bff", "#ff9a3c"][ri(0, 2)], .2);
      // ship at left
      p1(0, HZ - 28, 190, 28, "#141a48"); for (let y = 0; y < 14; y++) p1(0, HZ - 14 + y, 190 - y * 2.2, 1, "#141a48"); p1(0, HZ - 28, 190, 2, "#3a4590");
      p1(10, HZ - 28, 190, 1, "#2a3070"); p1(30, HZ - 56, 46, 28, "#0b0d26"); p1(34, HZ - 66, 20, 10, "#0b0d26"); p1(44, HZ - 82, 6, 16, "#0b0d26"); p1(44, HZ - 82, 6, 3, "#c4162a");
      for (let k = 0; k < 7; k++) p1(36 + k * 5, HZ - 50, 3, 2, "#ffcf7a", .9);
      for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) p1(92 + k * 22, HZ - 38 - j * 10, 20, 9, ["#5a1a2a", "#1c3a6a", "#4a3a1a", "#2a1a4a"][(k + j) % 4], .9);
      p1(4, HZ - 6, 3, 3, "#ff2a3a"); p1(180, HZ - 6, 3, 3, "#38ff9a");
      // cranes
      crane(150, HZ - 16, 112, "#222a5c"); crane(224, HZ - 12, 98, "#1c224c");
      // quay deck right
      p1(190, HZ - 4, NW - 190, NH - HZ + 4, "#07081a"); p1(190, HZ - 4, NW - 190, 2, "#2a3070");
      // warehouse
      const wx = 262, wy = HZ - 96;
      p1(wx, wy, NW - wx, 96 + 4, "#0b0c24"); p1(wx, wy, NW - wx, 3, "#2a3070"); p1(wx - 8, wy - 8, NW - wx + 8, 10, "#10123a");
      for (let k = 0; k < 8; k++) p1(wx + 6 + k * 22, wy + 12, 14, 18, "#12143a"), p1(wx + 8 + k * 22, wy + 15, 10, 8, R() < .35 ? "#ffcf7a" : "#1a2060", .8);
      halos.push([(wx + 57) * 2, (wy + 70) * 2, 220, "#ff9a3c", .35]); p1(wx + 18, wy + 40, 78, 60, "#ff9a3c"); p1(wx + 18, wy + 40, 78, 14, "#ffd890", .35); for (let k = 0; k < 6; k++) p1(wx + 18 + k * 13, wy + 40, 1, 60, "#7a3a10", .6);
      p1(wx + 14, wy + 36, 86, 4, "#07081a"); p1(wx + 6, wy + 30, 102, 76, "#ff9a3c", .09);
      for (let k = 0; k < 40; k++) p1(wx + 18 + k * 2, HZ + 2 + (k % 5) * 6, 1, 24 + (k % 7) * 4, "#ff9a3c", .06 + (k % 4) * .04);
      // big "9"
      const NINE = ["01110", "10001", "10001", "01111", "00001", "00001", "01110"]; const bx = wx + 118, by = wy + 26;
      p1(bx - 8, by - 8, 5 * 7 + 16, 7 * 7 + 16, "#ff9a3c", .08); p1(bx - 6, by - 6, 5 * 7 + 12, 7 * 7 + 12, "#0a0a1c"); p1(bx - 6, by - 6, 5 * 7 + 12, 1, "#ff9a3c"); p1(bx - 6, by + 7 * 7 + 5, 5 * 7 + 12, 1, "#ff9a3c");
      NINE.forEach((row, yy) => [...row].forEach((c, xx) => { if (c === "1") p1(bx + xx * 7, by + yy * 7, 7, 7, "#ffa24a"); }));
      for (let k = 0; k < 9; k++) p1(wx + 6 + k * 18, wy + 4, 12, 3, k % 3 ? "#38e1ff" : "#ff2e88", .8);
      // containers on the quay
      for (let k = 0; k < 3; k++) { const cx = 214 + k * 0; } p1(194, HZ - 26, 30, 26, "#3a1a2a"); p1(194, HZ - 26, 30, 2, "#6a2a3a"); p1(226, HZ - 22, 30, 22, "#1a3a4a");
      reflect(262, NW - 10, HZ + 6, "#ff9a3c", 30, 26);
      bigFigure(ri(300, 340), NH - 46, 1.9);
    } else if (th === "hanami") {
      p1(0, HZ - 8, NW, NH - HZ + 8, "#070612");
      const fx = 104, fw = 240;
      // two pagoda roofs
      const roof = (y, w, c) => { for (let k = 0; k < 14; k++) p1(fx + (fw - w) / 2 - k * .8 + (k > 10 ? -(k - 10) * 2 : 0), y + k, w + k * 1.6 - (k > 10 ? -(k - 10) * 4 : 0), 1, c); p1(fx + (fw - w) / 2 - 12, y + 10, 8, 3, c); p1(fx + (fw + w) / 2 + 4, y + 10, 8, 3, c); };
      p1(fx + 20, 34, fw - 40, 34, "#1c0c1e"); roof(24, fw - 70, "#2a1430"); roof(66, fw - 10, "#33183a");
      p1(fx + 10, 84, fw - 20, 90, "#2a0b18"); p1(fx + 10, 84, fw - 20, 2, "#7a1a2a");
      for (let k = 0; k < 6; k++) p1(fx + 20 + k * 36, 92, 14, 52, "#12060e"), p1(fx + 22 + k * 36, 96 + (k % 2) * 6, 10, 20, R() < .5 ? "#ffcf7a" : "#c4162a", .5);
      halos.push([(fx + 120) * 2, 300, 230, "#ffc470", .32]); p1(fx + 78, 120, 84, 54, "#ffc470"); p1(fx + 78, 120, 84, 12, "#fff0c0", .4); p1(fx + 118, 120, 2, 54, "#7a3a10"); p1(fx + 70, 112, 100, 8, "#0a0408");
      for (let k = 0; k < 26; k++) p1(fx + 74 + k * 4, 118, 2, 2, k % 2 ? "#ff2e88" : "#ffe6a8");   // marquee bulbs
      p1(fx + 66, 104, 108, 6, "#3a0a1c"); for (let k = 0; k < 5; k++) glyph(fx + 82 + k * 17, 105, "#ffcf7a", 1);
      lantern(fx + 18, 110, "#e0242e"); lantern(fx + fw - 18, 110, "#e0242e"); lantern(fx + 56, 118, "#ff7a3a"); lantern(fx + fw - 56, 118, "#ff7a3a");
      vsign(fx - 26, 80, 4, "#ff2e88"); vsign(fx + fw + 14, 70, 5, "#38e1ff");
      // sakura tree
      p1(36, 130, 5, 60, "#100810"); for (let k = 0; k < 140; k++) { const a = R() * 6.28, r = R() * 38; p1(40 + Math.cos(a) * r * 1.2, 112 + Math.sin(a) * r * .7, 2 + (k % 2), 2, ["#ff9ec4", "#ffc0d8", "#e86a9c"][k % 3], .55 + R() * .4); }
      for (let k = 0; k < 40; k++) p1(ri(0, NW), ri(60, NH - 10), 2, 1, "#ffb6d2", .7);   // drifting petals
      p1(0, HZ + 12, NW, 2, "#1c1c3a"); for (let k = 0; k < 30; k++) p1(fx + 70 + ri(-20, 100), HZ + 14 + ri(0, 60), 1, ri(6, 30), "#ffc470", .12 + R() * .25);
      reflect(20, NW - 20, HZ + 16, "#ff2e88", 14, 20); reflect(20, NW - 20, HZ + 16, "#38e1ff", 10, 20);
      bigFigure(ri(300, 380), NH - 46, 1.9);
    } else if (th === "faro") {
      p1(0, HZ - 4, NW, NH - HZ + 4, "#040820");
      for (let y = HZ; y < NH; y += 3) for (let k = 0; k < 6; k++) p1(ri(0, NW), y, ri(8, 40), 1, ["#38e1ff", "#a64bff", "#cfe8ff"][ri(0, 2)], .12 + R() * .2);
      // rocks + island
      for (let x = 250; x < NW; x++) p1(x, HZ - 20 + Math.sin(x / 13) * 5 + (x - 250) * -.04, 1, 70, "#0a0814");
      const lx = 300, top = 34;
      // beams
      const bm = (dir) => { for (let k = 0; k < 160; k++) { const spread = k * .22; p1(lx + 14 + dir * k * 2.6 - (dir < 0 ? 0 : 0), top + 8 - spread + 2, 3, spread * 2 + 2, "#fff2a8", .035); } };
      bm(1); bm(-1);
      // tower
      for (let y = 0; y < 148; y++) { const w = 22 + y * .06; const band = Math.floor(y / 18) % 2 ? "#14173f" : "#b83048"; p1(lx + 14 - w / 2, top + 14 + y, w, 1, band); p1(lx + 14 - w / 2, top + 14 + y, 1, 1, "#4a5290"); }
      p1(lx - 2, top + 8, 32, 5, "#0b0b22"); halos.push([(lx + 14) * 2, (top + 2) * 2, 300, "#fff2a8", .45]); p1(lx + 2, top - 6, 24, 14, "#fff2a8"); p1(lx - 4, top - 14, 6 + 24, 4, "#0b0b22"); p1(lx + 12, top - 22, 4, 8, "#0b0b22"); nglow(lx + 11, top - 3, 6, 6, "#fff2a8");
      for (let k = 0; k < 5; k++) p1(lx + 10, top + 30 + k * 26, 8, 4, "#ffcf7a", .9);
      // data-haven dish + antennas
      p1(lx + 30, top - 22, 1, 30, "#1d2350"); p1(lx + 26, top - 26, 10, 3, "#38e1ff"); p1(lx - 20, top - 10, 1, 22, "#1d2350"); p1(lx - 22, top - 12, 5, 2, "#ff2e88");
      for (let k = 0; k < 9; k++) p1(lx - 54 + k, top + 90 + k, 2, 1, "#38e1ff", .8 - k * .05);
      reflect(lx - 40, lx + 60, HZ + 4, "#fff2a8", 30, 40);
      for (let k = 0; k < 28; k++) p1(ri(0, 260), HZ + ri(2, 70), ri(8, 18), 1, "#dff4ff", .2);
      bigFigure(ri(60, 120), NH - 46, 1.9);
    } else if (th === "workshop") {
      p1(0, 0, NW, NH, "#08090f");
      // window with rain, neon outside
      p1(26, 28, 170, 108, "#0c1038"); for (let i = 0; i < 8; i++) { const bx = 30 + i * 20, bh = ri(20, 66); p1(bx, 136 - bh, 16, bh, "#14184a"); for (let k = 0; k < bh; k += 6) p1(bx + 3, 136 - bh + k + 2, 3, 2, R() < .5 ? "#ffd98a" : "#ff2e88", .8); }
      p1(120, 40, 10, 40, "#ff2e88", .5); p1(120, 40, 10, 1, "#ff2e88"); p1(34, 50, 6, 22, "#38e1ff", .6);
      for (let i = 0; i < 70; i++) p1(ri(26, 196), ri(28, 136), 1, ri(3, 8), "#9fb0ff", .3);
      p1(26, 28, 170, 3, "#14142c"); p1(26, 133, 170, 3, "#14142c"); p1(108, 28, 3, 108, "#14142c"); p1(26, 28, 3, 108, "#14142c"); p1(193, 28, 3, 108, "#14142c");
      p1(20, 22, 182, 120, "#ff2e88", .05);
      // shelves
      p1(220, 40, 200, 3, "#1c1c3a"); p1(220, 84, 200, 3, "#1c1c3a"); for (let i = 0; i < 12; i++) { p1(224 + i * 16, 26 + ri(0, 6), 12, 14 - ri(0, 6), ["#1c2a5a", "#3a1a2a", "#1a3a3a"][i % 3]); p1(224 + i * 16, 68 + ri(0, 6), 12, 16 - ri(0, 6), ["#2a1a4a", "#1a2a2a"][i % 2]); }
      // lamp
      p1(330, 0, 1, 30, "#1c1c3a"); halos.push([662, 68, 260, "#ffb25a", .3]); p1(318, 30, 26, 8, "#ffb25a"); lamp(331, 38, 14, "#ffb25a");
      // cables
      for (let c = 0; c < 4; c++) { const x0 = ri(210, 420); for (let k = 0; k < 40; k++) p1(x0 + k * 2, 96 + Math.sin(k / 6 + c) * 6 + c * 3, 2, 1, "#14142c"); }
      // bench with monitors
      p1(0, 178, NW, NH - 178, "#0c0c1c"); p1(0, 178, NW, 2, "#3a3a7a");
      for (let m = 0; m < 3; m++) { const mx = 40 + m * 112, my = 124 + (m % 2) * 6; p1(mx - 4, my - 4, 98, 62, "#0a0a18"); p1(mx, my, 90, 54, m === 1 ? "#0e3a3a" : "#0e1a4a"); halos.push([(mx + 45) * 2, (my + 27) * 2, 170, m === 1 ? "#3cffb0" : "#38e1ff", .22]); p1(mx - 12, my - 12, 114, 80, m === 1 ? "#3cffb0" : "#38e1ff", .07); for (let k = 0; k < 9; k++) p1(mx + 4, my + 4 + k * 5, ri(18, 78), 2, m === 1 ? "#3cffb0" : "#38e1ff", .5 + R() * .3); p1(mx + 40, my + 54, 10, 8, "#0a0a18"); }
      p1(380, 150, 56, 28, "#14142c"); p1(384, 154, 48, 14, "#ff2e88", .6); for (let k = 0; k < 6; k++) p1(386 + k * 8, 172, 5, 2, "#38ff9a", .9);   // the deck
      p1(150, 214, 140, 3, "#38e1ff", .35); p1(0, 232, NW, 20, "#05050a");
      bigFigure(ri(210, 250), NH - 46, 1.9);
    } else if (th === "street") {
      vsign(ri(30, 70), 20, 5, "#ff2e88"); vsign(ri(360, 410), 30, 4, "#38e1ff"); vsign(ri(180, 250), 10, 3, "#a64bff");
      umbrellas(HZ + 20); reflect(0, NW, HZ + 14, "#ff2e88", 22, 28); reflect(0, NW, HZ + 14, "#38e1ff", 18, 28);
      bigFigure(ri(160, 260), NH - 46, 2);
    } else if (th === "rooftop" || th === "tower") {
      for (let k = 0; k < 4; k++) p1(ri(0, NW), HZ - 20 - ri(0, 60), 3, 3, "#ff2a3a", .9);
      reflect(0, NW, HZ + 20, th === "tower" ? "#9fe9ff" : "#ff2e88", 26, 30); bigFigure(ri(60, 160), NH - 46, 2);
    } else if (th === "harbor") {
      crane(ri(60, 120), HZ - 10, 100, "#222a5c"); reflect(0, NW, HZ + 14, "#ff9a3c", 30, 28); bigFigure(ri(240, 330), NH - 46, 2);
    } else if (th === "seaside") {
      reflect(0, NW, HZ + 8, "#38e1ff", 26, 26); bigFigure(ri(40, 120), NH - 46, 2);
    } else if (th === "desert") {
      bigFigure(ri(80, 160), NH - 46, 2);
    }

    if (th === "tower") {
      // glass facade grid + lit lobby with doors
      p1(0, HZ - 6, NW, 8, "#10123a"); p1(150, HZ - 40, 150, 40, "#bfe8ff", .16); for (let k = 0; k < 10; k++) p1(150 + k * 15, HZ - 40, 1, 40, "#0a0c28", .8); p1(200, HZ - 28, 50, 28, "#fff3c8", .55); p1(224, HZ - 28, 2, 28, "#0a0c28");
      halos.push([450, (HZ - 14) * 2, 230, "#bfe8ff", .22]);
      for (let k = 0; k < 6; k++) p1(20 + k * 16, 20, 1, HZ - 30, "#a8e8ff", .05);
    }
    if (th === "clinic") {
      // gurney, drip stand and a heart-rate line
      p1(30, 196, 120, 6, "#2a4a7a"); p1(34, 202, 3, 30, "#2a4a7a"); p1(142, 202, 3, 30, "#2a4a7a"); p1(30, 186, 120, 10, "#d8e8ff", .55); p1(200, 120, 2, 112, "#6a9ad0"); p1(192, 120, 18, 2, "#6a9ad0"); p1(194, 124, 6, 10, "#7fd8ff", .6);
      p1(260, 150, 90, 56, "#06101e"); let hy2 = 178; for (let k = 0; k < 86; k++) { const dy = k % 22 === 10 ? -18 : k % 22 === 11 ? 12 : k % 22 === 12 ? -4 : 0; p1(264 + k, hy2 + dy, 1, 2, "#3cffb0"); } halos.push([610, 356, 160, "#3cffb0", .2]);
      p1(380, 40, 30, 30, "#e0f4ff", .12); p1(392, 44, 6, 22, "#ff3a4a", .8); p1(384, 52, 22, 6, "#ff3a4a", .8);
    }
    if (th === "desert" && /aurora/i.test(loc)) {
      // research station: radar dish, fence and lit hangar
      const sx = 250; p1(sx, HZ - 40, 90, 40, "#0c0816"); p1(sx + 6, HZ - 26, 28, 26, "#ffb25a", .85); halos.push([(sx + 20) * 2, (HZ - 12) * 2, 200, "#ffb25a", .3]); p1(sx + 60, HZ - 56, 3, 20, "#14102a"); for (let k = 0; k < 16; k++) p1(sx + 52 + k, HZ - 62 + Math.abs(k - 8) * .6, 1, 3, "#14102a"); p1(sx + 61, HZ - 68, 3, 3, "#ff2a3a");
      for (let x = 0; x < 200; x += 6) { p1(220 + x, HZ + 2, 1, 14, "#14102a"); } p1(220, HZ + 6, 200, 1, "#14102a"); p1(220, HZ + 12, 200, 1, "#14102a");
    }

    if (th === "rooftopbar") {
      // bar counter, tables with parasols, string lights
      p1(0, HZ - 4, NW, NH - HZ + 4, "#0a0816"); p1(0, HZ - 4, NW, 3, "#2a2a60");
      for (let k = 0; k < 36; k++) { const x = k * 13, y = 52 + Math.sin(k / 2.6) * 10; p1(x, y, 13, 1, "#14142c"); p1(x + 5, y + 1, 3, 3, ["#ffcf7a", "#ff2e88", "#38e1ff"][k % 3]); halos.push([(x + 6) * 2, (y + 3) * 2, 26, ["#ffcf7a", "#ff2e88", "#38e1ff"][k % 3], .22]); }
      p1(250, HZ - 44, 170, 44, "#14142c"); p1(250, HZ - 46, 170, 4, "#2a2a60"); for (let k = 0; k < 9; k++) { p1(260 + k * 17, HZ - 62, 3, 14, ["#38e1ff", "#ff2e88", "#ffcf7a"][k % 3], .8); p1(258 + k * 17, HZ - 64, 7, 3, "#fff", .5); }
      nglow(300, 20, 70, 14, "#ff2e88"); p1(306, 24, 58, 2, "#0a0816", .7); p1(306, 29, 58, 2, "#0a0816", .5);
      for (let t = 0; t < 3; t++) { const tx = 60 + t * 80; p1(tx, HZ - 40, 2, 38, "#14142c"); for (let k = 0; k < 18; k++) p1(tx - 18 + k * 2, HZ - 52 + Math.abs(k - 9) * .9, 2, 2, ["#ff2e88", "#38e1ff", "#a64bff"][t], .9); p1(tx - 10, HZ - 4, 20, 2, "#2a2a60"); }
      reflect(0, NW, HZ + 10, "#ff2e88", 18, 24);
    }
    if (th === "penthouse") {
      // panoramic glass wall with the skyline, warm lamps, a low table
      p1(0, 0, NW, NH, "#0a0810"); p1(30, 24, 388, 150, "#080a24");
      for (let i = 0; i < 26; i++) { const bx = 34 + i * 15, bh = ri(20, 100); p1(bx, 174 - bh, 12, bh, "#10143a"); for (let k = 0; k < bh; k += 6) if (R() < .5) p1(bx + 3, 174 - bh + k + 2, 2, 2, R() < .2 ? "#ff9a3c" : "#ffd98a", .8); }
      for (let k = 0; k < 6; k++) p1(30 + k * 78, 24, 3, 150, "#1c1830"); p1(30, 24, 388, 3, "#2a2440"); p1(30, 171, 388, 3, "#2a2440");
      for (let i = 0; i < 90; i++) p1(ri(30, 418), ri(24, 174), 1, ri(3, 8), "#9fb0ff", .25);
      halos.push([400, 150, 340, "#6a4aff", .12]);
      p1(0, 190, NW, NH - 190, "#120c14"); p1(80, 204, 150, 5, "#2a1c24"); p1(90, 209, 4, 22, "#2a1c24"); p1(216, 209, 4, 22, "#2a1c24"); p1(110, 194, 5, 10, "#ffcf7a", .8); halos.push([225, 396, 80, "#ffcf7a", .3]);
      p1(340, 130, 2, 80, "#2a1c24"); p1(330, 130, 22, 10, "#ffb25a"); halos.push([682, 280, 200, "#ffb25a", .3]);
      p1(300, 204, 110, 40, "#2a0e18"); p1(300, 204, 110, 6, "#4a1a28"); bigFigure(150, 164, 2.2);
    }
    if (/redwood/i.test(loc) && ["tower", "rooftop"].includes(th)) {
      // red crown beacons and vertical light strips
      for (let k = 0; k < 8; k++) { p1(40 + k * 50, 8, 3, 3, "#ff2a3a"); halos.push([(41 + k * 50) * 2, 20, 30, "#ff2a3a", .4]); }
      for (let k = 0; k < 7; k++) p1(150 + k * 22, 20, 2, 130, "#ff2a3a", .14);
    }
    if (dawn) {
      // low sun, warm light along the horizon
      const sxp = ri(120, 330); halos.push([sxp * 2, (HZ - 6) * 2, 420, "#ff8a4a", .5]); halos.push([sxp * 2, (HZ - 6) * 2, 140, "#ffd890", .6]);
      p1(sxp - 10, HZ - 16, 20, 14, "#fff0c0", .95); p1(sxp - 14, HZ - 12, 28, 6, "#fff0c0", .9); p1(0, HZ - 4, NW, 4, "#ffb06a", .25);
    }
    // rain streaks everywhere (diagonal)
    const rn = th === "interior" || th === "clinic" || th === "metro" || th === "theater" || th === "net" || th === "workshop" ? 0 : 170;
    for (let i = 0; i < rn; i++) { const x = ri(0, NW), y = ri(0, NH), l = ri(5, 11); for (let k = 0; k < l; k++) p1(x - k * .5, y + k, 1, 1, "#9fb0ff", .08 + .22 * (1 - k / l)); }
    // crisp rim light on skyline edges
    rims.forEach((r) => p1(r[0] * 2, r[1] * 2, r[2] * 2, 1, "#5560c0", .35));
    // vignette and scanlines (native)
    for (let y = 0; y < NH; y += 3) p1(0, y, NW, 1, "#000", .08);
    // ---------- hi-res pass (896x504): soft light, fog, fine rain, vignette ----------
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const CW = W * 4, CH = H * 4;
    ctx.globalCompositeOperation = "lighter";
    halos.forEach((h) => { const g = ctx.createRadialGradient(h[0], h[1], 0, h[0], h[1], h[2]); g.addColorStop(0, h[3]); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.globalAlpha = h[4]; ctx.fillStyle = g; ctx.fillRect(h[0] - h[2], h[1] - h[2], h[2] * 2, h[2] * 2); });
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    // low fog and wet-street sheen
    const hzY = (th === "interior" || th === "penthouse" || th === "clinic" || th === "workshop" || th === "theater" || th === "metro" || th === "net") ? CH * .72 : HZ * 4 / 2;
    const fg = ctx.createLinearGradient(0, hzY - 70, 0, hzY + 40); fg.addColorStop(0, "rgba(120,100,200,0)"); fg.addColorStop(.6, "rgba(120,100,200,.10)"); fg.addColorStop(1, "rgba(60,60,140,0)"); ctx.fillStyle = fg; ctx.fillRect(0, hzY - 70, CW, 110);
    const sh = ctx.createLinearGradient(0, hzY, 0, CH); sh.addColorStop(0, "rgba(90,110,255,.10)"); sh.addColorStop(1, "rgba(0,0,0,.25)"); ctx.fillStyle = sh; ctx.fillRect(0, hzY, CW, CH - hzY);
    // fine rain with anti-aliased lines
    if (rn) { ctx.lineWidth = 1; for (let i = 0; i < 260; i++) { const x = ri(0, CW), y = ri(0, CH), l = ri(10, 26); ctx.strokeStyle = "rgba(170,190,255," + (.10 + R() * .22).toFixed(2) + ")"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l * .28, y + l); ctx.stroke(); } }
    // splashes on the ground
    if (rn) { ctx.fillStyle = "rgba(190,210,255,.22)"; for (let i = 0; i < 60; i++) { const x = ri(0, CW), y = ri(hzY + 10, CH); ctx.fillRect(x, y, ri(3, 7), 1); } }
    // vignette
    const vg = ctx.createRadialGradient(CW / 2, CH / 2, CH * .35, CW / 2, CH / 2, CW * .62); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.55)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, CW, CH);
    return th;
  }
  return { draw: draw, theme: theme };
})();
