/* Procedural pixel-art backdrops: one scene per place, seeded so every scene looks different. */
const ART = (function () {
  const W = 224, H = 126;
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const mulberry = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  function theme(loc, title) {
    const s = (loc + " " + title).toLowerCase();
    const has = (re) => re.test(s);
    if (/^net|net,|architettura|nel net/.test(loc.toLowerCase()) || has(/architettura n17|nel net/)) return "net";
    if (has(/teatro|palcoscenico|platea|retropalco|camerino|foyer|sipario|ballatoio|biglietteria/)) return "theater";
    if (has(/clinica|istituto|lete|giardino interno|terapie|stanza 17|piano inferiore|ala est|ala ovest/)) return "clinic";
    if (has(/metro|stazione del molo|treno|vagone|binario/)) return "metro";
    if (has(/faro|molo 17/)) return "lighthouse";
    if (has(/tetto|eliporto|terrazza|cornicione|facciata|ponte del mercato/)) return "rooftop";
    if (has(/magazzino|hangar|caveau|dormitor|sottosuolo|tunnel|sala controllo|corridoio|scala|vano|cantina|seminterrato|rifugio/)) return "interior";
    if (has(/torre|attico|ufficio|ascensore|redwood|kessler|galleria|piano \d|corporate|downtown|salone|lobby|boutique|ostrander|cancello della torre/)) return "tower";
    if (has(/scogliera|pacifica|spiaggia|lungomare|porticciolo|costa|pescator|mare|sentiero/)) return "seaside";
    if (has(/badlands|deserto|duna|pozzo|aurora|santo domingo|campo|strada nei/)) return "desert";
    if (has(/molo|porto|container|banchina|gru|watson/)) return "harbor";
    return "street";
  }
  function draw(canvas, chapter, id, loc, title) {
    const th = theme(loc || "", title || "");
    const R = mulberry(hash(chapter + ":" + id + ":" + th));
    const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
    const ctx = canvas.getContext("2d");
    canvas.width = W; canvas.height = H;
    const px = (x, y, w, h, c, a) => { ctx.globalAlpha = a == null ? 1 : a; ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); ctx.globalAlpha = 1; };
    const NEON = ["#ff2e88", "#38e1ff", "#a64bff", "#ff5a3c", "#3cffb0"];
    const neon = () => NEON[ri(0, 4)];
    const glow = (x, y, w, h, c) => { px(x - 3, y - 3, w + 6, h + 6, c, .08); px(x - 1, y - 1, w + 2, h + 2, c, .18); px(x, y, w, h, c); };
    // sky bands
    const skyTop = { desert: ["#1b1030", "#3b1a45", "#6b2a4a"], clinic: ["#0b1830", "#12305a", "#1f4a7a"], theater: ["#12060c", "#2a0b16", "#3a1020"], net: ["#04050f", "#0b1030", "#14104a"] }[th] || ["#070a1c", "#121648", "#2a1a5c"];
    const bands = 14;
    for (let i = 0; i < bands; i++) {
      const t = i / (bands - 1), c = t < .5 ? skyTop[0] : t < .8 ? skyTop[1] : skyTop[2];
      px(0, i * (H * .8 / bands), W, H * .8 / bands + 1, c);
      px(0, i * (H * .8 / bands), W, H * .8 / bands + 1, skyTop[2], t * .35);
    }
    px(0, H * .8, W, H * .2, skyTop[0]);
    // stars / moon / clouds
    if (th !== "interior" && th !== "theater" && th !== "net") {
      for (let i = 0; i < 26; i++) px(ri(0, W), ri(0, 40), 1, 1, "#9fb0ff", .5);
      if (R() < .75) { const mx = ri(20, W - 30), my = ri(8, 30), mr = th === "desert" ? 15 : ri(7, 10); for (let y = -mr; y <= mr; y++) for (let x = -mr; x <= mr; x++) if (x * x + y * y <= mr * mr) px(mx + x, my + y, 1, 1, x * x + y * y > (mr - 2) * (mr - 2) ? "#cfd8ff" : "#aebbe8", .85); }
      for (let i = 0; i < 6; i++) { const cx = ri(-10, W), cy = ri(4, 48), cw = ri(30, 80); for (let k = 0; k < cw; k += 2) px(cx + k, cy + Math.sin(k / 7 + i) * 2, 3, 2, "#2a2f66", .35); }
    }
    // skyline layers
    const skyline = (base, hMin, hMax, col, litChance, step) => {
      let x = -4;
      while (x < W) {
        const w = ri(8, 18), h = ri(hMin, hMax);
        px(x, base - h, w, h + 2, col);
        if (R() < .3) px(x + w / 2 - 1, base - h - ri(3, 8), 2, ri(3, 8), col);
        for (let wy = base - h + 3; wy < base - 2; wy += step) for (let wx = x + 2; wx < x + w - 2; wx += 3) if (R() < litChance) px(wx, wy, 1, 1, R() < .15 ? "#ff9a3c" : "#ffd98a", .75);
        x += w + ri(0, 2);
      }
    };
    const horizon = th === "street" ? 84 : 82;
    const cityThemes = ["street", "harbor", "rooftop", "tower", "metro", "seaside", "lighthouse", "desert", "clinic"];
    if (cityThemes.includes(th) && th !== "desert") {
      skyline(horizon - 10, 14, 40, "#0b0d2a", .12, 4);
      skyline(horizon - 2, 20, th === "tower" ? 62 : 52, "#0a0b20", .22, 3);
    }
    // theme-specific scene
    const figure = (x, y, s) => { px(x - 2 * s, y - 9 * s, 4 * s, 4 * s, "#0a0a12"); px(x - 3 * s, y - 6 * s, 6 * s, 9 * s, "#0a0a12"); px(x - s, y - 6 * s, 2 * s, 2 * s, "#8a1e30"); px(x - 3 * s, y + 3 * s, 2 * s, 5 * s, "#0a0a12"); px(x + s, y + 3 * s, 2 * s, 5 * s, "#0a0a12"); };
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
    } else if (th === "seaside" || th === "lighthouse") {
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
    // vignette and scanlines
    for (let y = 0; y < H; y += 2) px(0, y, W, 1, "#000", .1);
    for (let i = 0; i < 6; i++) { px(0, i * 2, W, 2, "#000", .1 - i * .015); px(0, H - i * 2 - 2, W, 2, "#000", .12 - i * .015); }
    return th;
  }
  return { draw: draw, theme: theme };
})();
