#!/usr/bin/env node
// GYO Masası — Otomatik Canlı BIST Fiyat, Kur ve Çarpan Güncelleyici
// Kullanım:
//   node update_prices.js            (data.json'ı günceller)
//   node update_prices.js --dry-run  (yazmadan test eder)
//
// Yahoo Finance (.IS + TRY=X) üzerinden 59 BIST GYO hissesinin kapanış/canlı
// fiyatını, günlük getirisini, 52 haftalık dip/zirve, 3A/6A/1Y getiri,
// 30 günlük ortalama hacmini ve USD/TRY kurunu çekip tüm türetilmiş
// çarpanları (PD/DD, FD/kira, FD/satış, temettü verimi, tarihsel grafik) günceller.

const fs = require('fs');
const path = require('path');

const DRY_RUN = process.argv.includes('--dry-run');
const DATA_PATH = path.join(__dirname, 'data.json');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function istanbulNow() {
  const d = new Date();
  const fmtDate = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    day: '2-digit', month: '2-digit', year: 'numeric',
  }).format(d);
  const fmtTime = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(d);
  const isoParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(d); // YYYY-MM-DD
  return { tr: `${fmtDate} ${fmtTime}`, iso: isoParts };
}

async function fetchChart(symbol, range = '1y', attempt = 1) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=${range}&includePrePost=false`;
  try {
    const r = await fetch(url, {
      headers: { 'User-Agent': UA, 'Accept': 'application/json' },
      signal: AbortSignal.timeout(12000),
    });
    if ((r.status === 429 || r.status >= 500) && attempt < 3) {
      await new Promise(res => setTimeout(res, 700 * attempt));
      return fetchChart(symbol, range, attempt + 1);
    }
    if (!r.ok) return null;
    const j = await r.json();
    return j?.chart?.result?.[0] || null;
  } catch {
    if (attempt < 3) {
      await new Promise(res => setTimeout(res, 700 * attempt));
      return fetchChart(symbol, range, attempt + 1);
    }
    return null;
  }
}

function parseStockChart(res) {
  const meta = res?.meta;
  const ts = res?.timestamp || [];
  const q = res?.indicators?.quote?.[0] || {};
  const adj = res?.indicators?.adjclose?.[0]?.adjclose || null;
  const rawCloses = q.close || [];
  const highs = q.high || [];
  const lows = q.low || [];
  const vols = q.volume || [];

  const rows = [];
  for (let i = 0; i < ts.length; i++) {
    const c = rawCloses[i];
    if (c == null || !isFinite(c) || c <= 0) continue;
    rows.push({
      t: ts[i],
      c,
      ac: (adj && adj[i] != null && isFinite(adj[i]) && adj[i] > 0) ? adj[i] : c,
      h: (highs[i] != null && isFinite(highs[i]) && highs[i] > 0) ? highs[i] : c,
      l: (lows[i] != null && isFinite(lows[i]) && lows[i] > 0) ? lows[i] : c,
      v: (vols[i] != null && isFinite(vols[i]) && vols[i] >= 0) ? vols[i] : 0,
    });
  }

  const fiyat = (meta?.regularMarketPrice && isFinite(meta.regularMarketPrice))
    ? Number(meta.regularMarketPrice)
    : (rows.length ? rows[rows.length - 1].c : null);
  if (!fiyat || fiyat <= 0) return null;

  // Previous trading day close: second-to-last valid daily bar (fallback to previousClose)
  let prevClose = null;
  if (rows.length >= 2) {
    const lastBar = rows[rows.length - 1];
    const prevBar = rows[rows.length - 2];
    // If regularMarketTime matches last bar's trading day, prevClose is prevBar.c
    prevClose = prevBar.c;
    // Sanity fallback if lastBar is actually previous day (market opened today but no bar yet)
    if (meta?.regularMarketTime && (meta.regularMarketTime - lastBar.t) > 18 * 3600) {
      prevClose = lastBar.c;
    }
  } else if (meta?.previousClose && isFinite(meta.previousClose)) {
    prevClose = meta.previousClose;
  }

  const gunluk = (prevClose && prevClose > 0) ? Number(((fiyat / prevClose - 1) * 100).toFixed(2)) : 0;

  // 52-week high & low with exact dates
  let yy = fiyat, yd = fiyat, yyt = null, ydt = null;
  for (const r of rows) {
    if (r.h >= yy) { yy = r.h; yyt = new Date(r.t * 1000).toISOString().slice(0, 10); }
    if (r.l <= yd) { yd = r.l; ydt = new Date(r.t * 1000).toISOString().slice(0, 10); }
  }
  if (meta?.fiftyTwoWeekHigh && meta.fiftyTwoWeekHigh > yy) yy = meta.fiftyTwoWeekHigh;
  if (meta?.fiftyTwoWeekLow && meta.fiftyTwoWeekLow > 0 && meta.fiftyTwoWeekLow < yd) yd = meta.fiftyTwoWeekLow;

  // 30-day average daily TL turnover
  const last30 = rows.slice(-30);
  const avgTurnover = last30.length
    ? last30.reduce((sum, r) => sum + (r.c * r.v), 0) / last30.length
    : null;

  // 3M (90d), 6M (180d), 1Y (360d) returns using split/dividend adjusted close
  const lastT = rows.length ? rows[rows.length - 1].t : Math.floor(Date.now() / 1000);
  const lastAc = rows.length ? rows[rows.length - 1].ac : fiyat;
  const retSince = (days) => {
    const target = lastT - days * 86400;
    // Only compute if data spans at least 85% of the requested horizon
    if (!rows.length || rows[0].t > lastT - days * 0.82 * 86400) return null;
    let best = rows[0];
    for (const r of rows) {
      if (Math.abs(r.t - target) < Math.abs(best.t - target)) best = r;
    }
    return best.ac > 0 ? (lastAc / best.ac - 1) : null;
  };

  return {
    fiyat: Number(fiyat.toFixed(4)),
    gunluk,
    yd: Number(yd.toFixed(4)),
    yy: Number(yy.toFixed(4)),
    ydt,
    yyt,
    ortHacim: avgTurnover != null && avgTurnover > 0 ? Math.round(avgTurnover) : null,
    d3: retSince(90),
    d6: retSince(180),
    d1: retSince(360),
    tradeIso: rows.length ? new Date(rows[rows.length - 1].t * 1000).toISOString().slice(0, 10) : null,
  };
}

function daysBetween(isoA, isoB) {
  const a = new Date(isoA + 'T00:00:00Z');
  const b = new Date(isoB + 'T00:00:00Z');
  return Math.round((b - a) / 86400000);
}

async function main() {
  const D = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  const now = istanbulNow();
  console.log(`[GYO Masası] Güncelleme başlıyor (${now.tr} Europe/Istanbul)${DRY_RUN ? ' [DRY-RUN]' : ''}...`);

  // 1. Live USD/TRY FX
  const fxChart = await fetchChart('TRY=X', '5d');
  const fxPx = fxChart?.meta?.regularMarketPrice;
  if (fxPx && isFinite(fxPx) && fxPx > 10) {
    D.fx = {
      usd: Number(fxPx.toFixed(2)),
      usd_tam: Number(fxPx.toFixed(4)),
      tarih: `${now.tr} (Otomatik BIST)`,
    };
    console.log(`USD/TRY: ${D.fx.usd} (${D.fx.usd_tam})`);
  } else {
    console.warn('Uyarı: USD/TRY kuru çekilemedi, mevcut kur korunuyor.');
  }

  // 2. Fetch all 59 tickers with concurrency 6
  const results = {};
  const tickers = D.sirketler.map(s => s.kod);
  for (let i = 0; i < tickers.length; i += 6) {
    const batch = tickers.slice(i, i + 6);
    await Promise.all(batch.map(async (kod) => {
      const res = await fetchChart(`${kod}.IS`, '1y');
      if (res) {
        const parsed = parseStockChart(res);
        if (parsed) results[kod] = parsed;
      }
    }));
  }

  const okCount = Object.keys(results).length;
  const missed = tickers.filter(k => !results[k]);
  console.log(`Çekilen hisse: ${okCount} / ${tickers.length}${missed.length ? ' | Eksik: ' + missed.join(', ') : ''}`);

  if (okCount < Math.floor(tickers.length * 0.85)) {
    console.error('HATA: Hisselerin %85\'inden azı çekilebildi, data.json değiştirilmedi.');
    process.exit(1);
  }

  // Determine latest BIST trade date across fetched stocks
  const tradeDates = Object.values(results).map(r => r.tradeIso).filter(Boolean).sort();
  const latestTradeIso = tradeDates[tradeDates.length - 1] || now.iso;

  // Gecikmeli GitHub Actions 'schedule' çalışması koruması:
  // Eğer 18:15 tetiklemesi bugünün BIST kapanış fiyatlarını zaten yazdıysa ve hisse fiyatlarında
  // değişiklik yoksa, gece yarısı gecikmeli çalışan schedule commit'i zaman damgasını ezmesin.
  if (process.env.GITHUB_EVENT_NAME === 'schedule' && D.son_islem_tarihi === latestTradeIso) {
    const degisen = D.sirketler.filter(s => {
      const q = results[s.kod];
      return q && Math.abs((s.fiyat || 0) - q.fiyat) > 1e-4;
    }).length;
    if (degisen === 0) {
      console.log(`[GYO Masası] ${latestTradeIso} BIST kapanış fiyatları zaten güncel (0 fiyat değişimi); gecikmeli schedule yazımı atlandı.`);
      process.exit(0);
    }
  }
  D.son_islem_tarihi = latestTradeIso;

  // Decide whether to update last gecmis point or append a new bi-weekly point
  let appendGecmis = false;
  if (D.gecmis && Array.isArray(D.gecmis.tarih) && D.gecmis.tarih.length >= 2) {
    const prevAnchor = D.gecmis.tarih[D.gecmis.tarih.length - 2];
    const gapFromPrev = daysBetween(prevAnchor, latestTradeIso);
    if (gapFromPrev >= 14 && daysBetween(D.gecmis.tarih[D.gecmis.tarih.length - 1], latestTradeIso) >= 7) {
      appendGecmis = true;
      D.gecmis.tarih.push(latestTradeIso);
    } else if (latestTradeIso >= D.gecmis.tarih[D.gecmis.tarih.length - 1]) {
      D.gecmis.tarih[D.gecmis.tarih.length - 1] = latestTradeIso;
    }
  }

  // 3. Apply updates & recalculate every dependent ratio
  for (const s of D.sirketler) {
    const q = results[s.kod];
    if (!q) {
      if (appendGecmis && D.gecmis?.seri?.[s.kod]) {
        const arr = D.gecmis.seri[s.kod];
        arr.push(arr[arr.length - 1]);
      }
      continue;
    }

    const oldPd = s.pd;
    const newPd = (s.pay * q.fiyat) / 1000;
    const deltaPd = newPd - oldPd;

    s.fiyat = q.fiyat;
    s.gunluk = q.gunluk;
    s.pd = newPd;

    if (s.tem) {
      s.tem.verim = (s.tem.k12 && s.fiyat > 0) ? (s.tem.k12 / s.fiyat) : 0;
    }

    if (s.kira) {
      if (s.kira.fd != null) {
        s.kira.fd = s.kira.fd + deltaPd;
        s.kira.carpan = (s.kira.fd > 0 && s.kira.ltm > 0) ? (s.kira.fd / s.kira.ltm) : null;
        s.kira.getiri = (s.kira.fd > 0 && s.kira.ltm_b != null) ? (s.kira.ltm_b / s.kira.fd) : null;
      }
      if (s.kira.fd_net != null) {
        s.kira.fd_net = s.kira.fd_net + deltaPd;
        s.kira.carpan_net = (s.kira.fd_net > 0 && s.kira.ltm > 0) ? (s.kira.fd_net / s.kira.ltm) : null;
      }
    }

    if (s.satis && s.satis.fd != null) {
      s.satis.fd = s.satis.fd + deltaPd;
      s.satis.c_h = (s.satis.fd > 0 && s.satis.ttm_h > 0) ? (s.satis.fd / s.satis.ttm_h) : null;
      s.satis.c_b = (s.satis.fd > 0 && s.satis.ttm_b > 0) ? (s.satis.fd / s.satis.ttm_b) : null;
      s.satis.c_stok = (s.satis.fd > 0 && s.satis.stok > 0) ? (s.satis.fd / s.satis.stok) : null;
      if (s.satis.ons && s.satis.ons.ltm > 0) {
        s.satis.ons.carpan = s.satis.fd > 0 ? (s.satis.fd / s.satis.ons.ltm) : null;
      }
    }

    if (!s.fy) s.fy = {};
    s.fy.yd = Math.min(q.yd, q.fiyat);
    s.fy.yy = Math.max(q.yy, q.fiyat);
    if (q.ydt) s.fy.ydt = q.ydt;
    if (q.yyt) s.fy.yyt = q.yyt;
    if (q.ortHacim != null) s.fy.gunluk = q.ortHacim;
    if (q.d3 != null) s.fy.d3 = q.d3;
    if (q.d6 != null) s.fy.d6 = q.d6;
    if (q.d1 != null) s.fy.d1 = q.d1;
    s.fy.zirve = s.fy.yy > 0 ? (q.fiyat / s.fy.yy - 1) : null;
    s.fy.konum = s.fy.yy > s.fy.yd ? Math.max(0, Math.min(1, (q.fiyat - s.fy.yd) / (s.fy.yy - s.fy.yd))) : null;
    s.fy.kaynak = `Otomatik BIST gün sonu (Yahoo Finance .IS), ${now.tr}`;

    if (s.dog && s.dog.fiyat) {
      s.dog.fiyat = { ft: q.fiyat, fi: null, ok: true };
    }

    if (D.gecmis?.seri?.[s.kod] && Array.isArray(D.gecmis.seri[s.kod])) {
      const pddd = (s.b && s.b.ozk > 0) ? Number((s.pd / s.b.ozk).toFixed(4)) : null;
      if (appendGecmis) D.gecmis.seri[s.kod].push(pddd);
      else D.gecmis.seri[s.kod][D.gecmis.seri[s.kod].length - 1] = pddd;
    }
  }

  D.piyasa_zaman = `${now.tr} (Otomatik BIST)`;

  const totalPdMlr = D.sirketler.reduce((a, s) => a + (s.pd || 0), 0) / 1e6;
  const pddds = D.sirketler.map(s => s.b?.ozk > 0 ? s.pd / s.b.ozk : null).filter(x => x != null).sort((a, b) => a - b);
  const medPddd = pddds[Math.floor(pddds.length / 2)];
  const topUp = [...D.sirketler].sort((a, b) => b.gunluk - a.gunluk).slice(0, 3);
  const topDn = [...D.sirketler].sort((a, b) => a.gunluk - b.gunluk).slice(0, 3);

  console.log(`Toplam PD: ${totalPdMlr.toFixed(2)} mlr TL (${(totalPdMlr / D.fx.usd).toFixed(2)} mlr $) | Medyan PD/DD: ${medPddd.toFixed(4)}`);
  console.log(`En çok yükselen: ${topUp.map(s => `${s.kod} ${s.fiyat} (${s.gunluk >= 0 ? '+' : ''}${s.gunluk}%)`).join(', ')}`);
  console.log(`En çok düşen:    ${topDn.map(s => `${s.kod} ${s.fiyat} (${s.gunluk}%)`).join(', ')}`);

  if (!DRY_RUN) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(D), 'utf8');
    console.log('data.json başarıyla güncellendi.');
  } else {
    console.log('[DRY-RUN] data.json değiştirilmedi.');
  }
}

main().catch(err => {
  console.error('Güncelleme hatası:', err);
  process.exit(1);
});
