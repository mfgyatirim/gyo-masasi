// GYO Masası — İnteraktif Gerçek Harita Motoru (v3 · Leaflet + CartoDB / Uydu + Akıllı Kümeleme)
(function (global) {
  'use strict';

  const IST_ILCE = {
    'beşiktaş': [41.043, 29.007], 'dikilitaş': [41.053, 29.002], 'levent': [41.082, 29.012], 'etiler': [41.081, 29.033], 'akmerkez': [41.077, 29.027], 'zorlu': [41.067, 29.017], 'kanyon': [41.078, 29.011],
    'şişli': [41.060, 28.987], 'bomonti': [41.057, 28.981], 'nişantaşı': [41.051, 28.994], 'mecidiyeköy': [41.066, 28.996], 'torun center': [41.065, 28.999],
    'beyoğlu': [41.036, 28.977], 'karaköy': [41.023, 28.976], 'galata': [41.026, 28.974], 'fındıklı': [41.032, 28.989], 'tahir han': [41.024, 28.976], 'galatasaray': [41.033, 28.978], 'taksim': [41.037, 28.985],
    'kağıthane': [41.082, 28.972], 'vadistanbul': [41.106, 28.988], 'skyland': [41.105, 28.991],
    'sarıyer': [41.167, 29.057], 'maslak': [41.112, 29.020], 'istinye': [41.115, 29.055], 'zekeriyaköy': [41.201, 29.028], 'ayazağa': [41.116, 28.994],
    'eyüpsultan': [41.050, 28.933], 'eyüp': [41.050, 28.933], 'flatofis': [41.046, 28.937], 'göktürk': [41.179, 28.888], 'kemerburgaz': [41.158, 28.912], 'hasdal': [41.095, 28.948], '5. levent': [41.088, 28.935],
    'fatih': [41.018, 28.949], 'yedikule': [40.994, 28.923], 'zeytinburnu': [40.994, 28.904], 'büyükyalı': [40.985, 28.902], 'bayrampaşa': [41.045, 28.902], 'gaziosmanpaşa': [41.065, 28.913],
    'esenler': [41.043, 28.876], 'bağcılar': [41.039, 28.856], 'mahmutbey': [41.056, 28.823], 'güngören': [41.022, 28.872], 'bahçelievler': [41.002, 28.856],
    'bakırköy': [40.980, 28.872], 'ataköy': [40.978, 28.852], 'florya': [40.976, 28.791], 'yeşilköy': [40.962, 28.824],
    'küçükçekmece': [41.004, 28.780], 'halkalı': [41.035, 28.792], 'atakent': [41.044, 28.783], 'bosphorus city': [41.048, 28.787],
    'başakşehir': [41.097, 28.802], 'mall of istanbul': [41.063, 28.807], 'deposite': [41.073, 28.798], 'ikitelli': [41.074, 28.795], 'kayaşehir': [41.116, 28.773], 'bahçeşehir': [41.067, 28.685], 'ispartakule': [41.062, 28.715],
    'avcılar': [40.979, 28.721], 'esenyurt': [41.034, 28.680], 'torium': [41.006, 28.686], 'akbatı': [41.061, 28.670], 'beylikdüzü': [41.002, 28.641], 'büyükçekmece': [41.020, 28.585], 'hadımköy': [41.158, 28.622], 'arnavutköy': [41.185, 28.740], 'çatalca': [41.143, 28.461], 'silivri': [41.073, 28.246],
    'üsküdar': [41.025, 29.015], 'altunizade': [41.021, 29.042], 'validebağ': [41.014, 29.043], 'çamlıca': [41.027, 29.068], 'acibadem': [41.003, 29.042], 'acıbadem': [41.003, 29.042], 'akasya': [41.002, 29.054],
    'kadıköy': [40.990, 29.029], 'kozyatağı': [40.972, 29.098], 'kozzy': [40.969, 29.098], 'erenköy': [40.972, 29.076], 'göztepe': [40.979, 29.062], 'fikirtepe': [40.995, 29.055], 'bağdat': [40.964, 29.072], 'söğütlüçeşme': [40.991, 29.037], 'bostancı': [40.953, 29.095],
    'ataşehir': [40.983, 29.127], 'finans merkezi': [40.996, 29.109], 'finansşehir': [40.998, 29.115], 'ifm': [40.996, 29.109], 'küçükbakkalköy': [40.981, 29.114], 'şerifali': [41.004, 29.138], 'inkılap': [41.022, 29.112], 'metropol': [40.994, 29.122], 'watergarden': [40.998, 29.099],
    'ümraniye': [41.025, 29.115], 'çakmaklı': [41.018, 29.146], 'çekmeköy': [41.036, 29.176], 'ömerli': [41.095, 29.335],
    'beykoz': [41.134, 29.101], 'paşabahçe': [41.116, 29.095], 'kavacık': [41.092, 29.092], 'riva': [41.222, 29.222],
    'maltepe': [40.935, 29.155], 'hilltown küçükyalı': [40.952, 29.116], 'küçükyalı': [40.950, 29.118], 'piazza': [40.916, 29.158], 'dragos': [40.916, 29.148], 'kartal': [40.890, 29.185], 'sancaktepe': [41.003, 29.231], 'sultanbeyli': [40.967, 29.266],
    'pendik': [40.879, 29.258], 'pendorya': [40.886, 29.247], 'kurtköy': [40.915, 29.307], 'viaport': [40.938, 29.322], 'tuzla': [40.842, 29.301], 'şile': [41.175, 29.613]
  };

  const TR_YER = {
    'istanbul': [41.015, 28.979, 'İstanbul'],
    'ankamall': [39.951, 32.831, 'Ankara'], 'ankara': [39.933, 32.859, 'Ankara'], 'çankaya': [39.900, 32.860, 'Ankara'], 'mühye': [39.874, 32.875, 'Ankara'], 'oran': [39.847, 32.838, 'Ankara'], 'incek': [39.825, 32.725, 'Ankara'], 'gölbaşı': [39.792, 32.807, 'Ankara'], 'yenimahalle': [39.972, 32.810, 'Ankara'], 'keçiören': [39.985, 32.866, 'Ankara'], 'etimesgut': [39.946, 32.675, 'Ankara'], 'polatlı': [39.584, 32.147, 'Ankara'], 'kızılcahamam': [40.471, 32.650, 'Ankara'], 'esenboğa': [40.128, 32.995, 'Ankara'], 'alacaatlı': [39.865, 32.688, 'Ankara'], 'çukurambar': [39.910, 32.810, 'Ankara'], 'gop': [39.898, 32.868, 'Ankara'], 'güneypark': [39.868, 32.845, 'Ankara'], 'altınoran': [39.855, 32.842, 'Ankara'], 'yaşamkent': [39.873, 32.658, 'Ankara'], 'ümitköy': [39.899, 32.705, 'Ankara'], 'mamak': [39.927, 32.918, 'Ankara'], 'sincan': [39.973, 32.581, 'Ankara'], 'akyurt': [40.133, 33.085, 'Ankara'],
    'izmir': [38.423, 27.142, 'İzmir'], 'alsancak': [38.438, 27.143, 'İzmir'], 'konak': [38.419, 27.128, 'İzmir'], 'bayraklı': [38.462, 27.167, 'İzmir'], 'karşıyaka': [38.460, 27.110, 'İzmir'], 'bornova': [38.469, 27.216, 'İzmir'], 'urla': [38.323, 26.764, 'İzmir'], 'çeşme': [38.324, 26.303, 'İzmir'], 'alaçatı': [38.281, 26.377, 'İzmir'], 'torbalı': [38.152, 27.362, 'İzmir'], 'gaziemir': [38.322, 27.128, 'İzmir'], 'menemen': [38.607, 27.069, 'İzmir'], 'buca': [38.387, 27.176, 'İzmir'], 'narlıdere': [38.397, 26.999, 'İzmir'], 'seferihisar': [38.196, 26.839, 'İzmir'], 'çiğli': [38.497, 27.058, 'İzmir'],
    'antalya': [36.896, 30.713, 'Antalya'], 'belek': [36.862, 31.055, 'Antalya'], 'serik': [36.916, 31.100, 'Antalya'], 'kemer': [36.597, 30.560, 'Antalya'], 'alanya': [36.544, 31.995, 'Antalya'], 'manavgat': [36.786, 31.443, 'Antalya'], 'lara': [36.854, 30.785, 'Antalya'], 'kundu': [36.857, 30.862, 'Antalya'], 'kepez': [36.937, 30.710, 'Antalya'], 'muratpaşa': [36.884, 30.705, 'Antalya'], 'konyaaltı': [36.865, 30.630, 'Antalya'], 'kaş': [36.201, 29.637, 'Antalya'], 'döşemealtı': [37.022, 30.608, 'Antalya'], 'aksu': [36.947, 30.852, 'Antalya'],
    'muğla': [37.215, 28.363, 'Muğla'], 'kızılbük': [36.809, 28.234, 'Muğla'], 'bodrum': [37.034, 27.430, 'Muğla'], 'marmaris': [36.855, 28.274, 'Muğla'], 'fethiye': [36.651, 29.126, 'Muğla'], 'milas': [37.316, 27.784, 'Muğla'], 'datça': [36.726, 27.686, 'Muğla'], 'dalaman': [36.766, 28.802, 'Muğla'], 'ortaca': [36.839, 28.764, 'Muğla'], 'köyceğiz': [36.968, 28.688, 'Muğla'], 'ula': [37.104, 28.416, 'Muğla'],
    'bursa': [40.188, 29.061, 'Bursa'], 'nilüfer': [40.214, 28.943, 'Bursa'], 'osmangazi': [40.195, 29.060, 'Bursa'], 'karacabey': [40.214, 28.356, 'Bursa'], 'mudanya': [40.376, 28.882, 'Bursa'], 'inegöl': [40.078, 29.513, 'Bursa'], 'yıldırım': [40.184, 29.115, 'Bursa'], 'gemlik': [40.432, 29.156, 'Bursa'],
    'kocaeli': [40.765, 29.940, 'Kocaeli'], 'izmit': [40.766, 29.917, 'Kocaeli'], 'gebze': [40.802, 29.430, 'Kocaeli'], 'çayırova': [40.825, 29.373, 'Kocaeli'], 'şekerpınar': [40.858, 29.392, 'Kocaeli'], 'dilovası': [40.785, 29.540, 'Kocaeli'], 'kartepe': [40.753, 30.023, 'Kocaeli'], 'körfez': [40.776, 29.736, 'Kocaeli'], 'derince': [40.756, 29.830, 'Kocaeli'], 'başiskele': [40.715, 29.930, 'Kocaeli'], 'gölcük': [40.717, 29.818, 'Kocaeli'],
    'adana': [37.000, 35.321, 'Adana'], 'yüreğir': [36.989, 35.344, 'Adana'], 'seyhan': [36.993, 35.311, 'Adana'], 'çukurova': [37.053, 35.276, 'Adana'],
    'mersin': [36.812, 34.641, 'Mersin'], 'gaziantep': [37.066, 37.383, 'Gaziantep'], 'konya': [37.874, 32.493, 'Konya'], 'selçuklu': [37.947, 32.492, 'Konya'], 'kayseri': [38.731, 35.478, 'Kayseri'], 'eskişehir': [39.776, 30.520, 'Eskişehir'],
    'sakarya': [40.756, 30.378, 'Sakarya'], 'adapazarı': [40.780, 30.403, 'Sakarya'], 'serdivan': [40.762, 30.354, 'Sakarya'], 'sapanca': [40.691, 30.267, 'Sakarya'], 'arifiye': [40.714, 30.360, 'Sakarya'],
    'tekirdağ': [40.978, 27.511, 'Tekirdağ'], 'çorlu': [41.159, 27.800, 'Tekirdağ'], 'çerkezköy': [41.285, 27.999, 'Tekirdağ'], 'kapaklı': [41.329, 27.977, 'Tekirdağ'], 'süleymanpaşa': [40.978, 27.511, 'Tekirdağ'], 'ergene': [41.213, 27.768, 'Tekirdağ'],
    'balıkesir': [39.648, 27.882, 'Balıkesir'], 'güre': [39.589, 26.866, 'Balıkesir'], 'edremit': [39.596, 27.024, 'Balıkesir'], 'altınoluk': [39.570, 26.737, 'Balıkesir'], 'ayvalık': [39.319, 26.693, 'Balıkesir'], 'bandırma': [40.352, 27.976, 'Balıkesir'], 'karesi': [39.652, 27.880, 'Balıkesir'],
    'manisa': [38.619, 27.428, 'Manisa'], 'turgutlu': [38.495, 27.700, 'Manisa'], 'akhisar': [38.918, 27.836, 'Manisa'], 'şehzadeler': [38.613, 27.432, 'Manisa'], 'yunusemre': [38.625, 27.400, 'Manisa'],
    'denizli': [37.776, 29.086, 'Denizli'], 'aydın': [37.856, 27.841, 'Aydın'], 'kuşadası': [37.857, 27.261, 'Aydın'], 'didim': [37.375, 27.267, 'Aydın'],
    'samsun': [41.286, 36.330, 'Samsun'], 'canik': [41.269, 36.353, 'Samsun'], 'trabzon': [41.002, 39.716, 'Trabzon'], 'ordu': [40.986, 37.879, 'Ordu'], 'rize': [41.020, 40.523, 'Rize'], 'giresun': [40.912, 38.389, 'Giresun'],
    'erzurum': [39.905, 41.265, 'Erzurum'], 'malatya': [38.355, 38.309, 'Malatya'], 'elazığ': [38.674, 39.222, 'Elazığ'], 'diyarbakır': [37.914, 40.230, 'Diyarbakır'], 'şanlıurfa': [37.159, 38.796, 'Şanlıurfa'], 'eyyübiye': [37.147, 38.792, 'Şanlıurfa'], 'urfa': [37.159, 38.796, 'Şanlıurfa'],
    'hatay': [36.202, 36.160, 'Hatay'], 'antakya': [36.202, 36.160, 'Hatay'], 'iskenderun': [36.587, 36.173, 'Hatay'], 'kahramanmaraş': [37.585, 36.937, 'Kahramanmaraş'], 'onikişubat': [37.590, 36.901, 'Kahramanmaraş'], 'maraş': [37.585, 36.937, 'Kahramanmaraş'], 'adıyaman': [37.764, 38.278, 'Adıyaman'], 'osmaniye': [37.074, 36.247, 'Osmaniye'], 'kilis': [36.718, 37.121, 'Kilis'],
    'van': [38.501, 43.373, 'Van'], 'mardin': [37.312, 40.735, 'Mardin'], 'batman': [37.881, 41.135, 'Batman'], 'siirt': [37.933, 41.950, 'Siirt'], 'şırnak': [37.516, 42.461, 'Şırnak'], 'hakkari': [37.574, 43.740, 'Hakkâri'], 'ağrı': [39.719, 43.050, 'Ağrı'], 'kars': [40.601, 43.097, 'Kars'], 'iğdır': [39.920, 44.045, 'Iğdır'], 'ardahan': [41.110, 42.702, 'Ardahan'], 'artvin': [41.182, 41.818, 'Artvin'], 'erzincan': [39.750, 39.500, 'Erzincan'], 'bingöl': [38.885, 40.498, 'Bingöl'], 'muş': [38.743, 41.506, 'Muş'], 'bitlis': [38.400, 42.109, 'Bitlis'], 'tunceli': [39.108, 39.548, 'Tunceli'],
    'sivas': [39.747, 37.017, 'Sivas'], 'tokat': [40.316, 36.554, 'Tokat'], 'amasya': [40.650, 35.833, 'Amasya'], 'çorum': [40.550, 34.955, 'Çorum'], 'yozgat': [39.818, 34.814, 'Yozgat'], 'kırıkkale': [39.846, 33.515, 'Kırıkkale'], 'kırşehir': [39.142, 34.170, 'Kırşehir'], 'nevşehir': [38.624, 34.723, 'Nevşehir'], 'aksaray': [38.368, 34.037, 'Aksaray'], 'niğde': [37.966, 34.679, 'Niğde'], 'karaman': [37.175, 33.228, 'Karaman'],
    'afyon': [38.750, 30.556, 'Afyonkarahisar'], 'afyonkarahisar': [38.750, 30.556, 'Afyonkarahisar'], 'emirdağ': [39.019, 31.150, 'Afyonkarahisar'], 'kütahya': [39.416, 29.983, 'Kütahya'], 'uşak': [38.682, 29.408, 'Uşak'], 'isparta': [37.764, 30.556, 'Isparta'], 'burdur': [37.720, 30.290, 'Burdur'],
    'bolu': [40.735, 31.606, 'Bolu'], 'düzce': [40.843, 31.156, 'Düzce'], 'zonguldak': [41.456, 31.798, 'Zonguldak'], 'karabük': [41.206, 32.620, 'Karabük'], 'bartın': [41.634, 32.337, 'Bartın'], 'kastamonu': [41.388, 33.782, 'Kastamonu'], 'sinop': [42.023, 35.153, 'Sinop'], 'çankırı': [40.601, 33.613, 'Çankırı'], 'bilecik': [40.145, 29.979, 'Bilecik'], 'yalova': [40.650, 29.266, 'Yalova'], 'çanakkale': [40.155, 26.414, 'Çanakkale'], 'edirne': [41.677, 26.555, 'Edirne'], 'kırklareli': [41.733, 27.225, 'Kırklareli'], 'lüleburgaz': [41.406, 27.359, 'Kırklareli'], 'gümüşhane': [40.460, 39.481, 'Gümüşhane'], 'bayburt': [40.255, 40.224, 'Bayburt']
  };

  // Yurtdışı gerçek koordinatlarla: artık Avrupa / KKTC / Rusya / ABD varlıkları da haritada!
  const YURTDISI = [
    ['moskova', 'Rusya', 55.756, 37.617], ['samara', 'Rusya', 53.196, 50.100], ['kaliningrad', 'Rusya', 54.710, 20.452], ['yaroslavl', 'Rusya', 57.626, 39.884], ['rusya', 'Rusya', 55.756, 37.617],
    ['frankfurt', 'Almanya', 50.111, 8.682], ['solingen', 'Almanya', 51.165, 7.067], ['grevenbroich', 'Almanya', 51.088, 6.588], ['berlin', 'Almanya', 52.520, 13.405], ['münih', 'Almanya', 48.135, 11.582], ['düsseldorf', 'Almanya', 51.228, 6.773], ['almanya', 'Almanya', 51.166, 10.452],
    ['benalmádena', 'İspanya', 36.599, -4.517], ['mijas', 'İspanya', 36.596, -4.637], ['marbella', 'İspanya', 36.510, -4.882], ['ispanya', 'İspanya', 40.417, -3.704],
    ['girne', 'KKTC', 35.336, 33.318], ['lefkoşa', 'KKTC', 35.185, 33.382], ['kktc', 'KKTC', 35.240, 33.350], ['kıbrıs', 'KKTC', 35.240, 33.350],
    ['londra', 'İngiltere', 51.507, -0.128], ['ingiltere', 'İngiltere', 51.507, -0.128],
    ['florida', 'ABD', 25.762, -80.192], ['miami', 'ABD', 25.762, -80.192], ['abd', 'ABD', 38.907, -77.037], ['amerika', 'ABD', 38.907, -77.037],
    ['bükreş', 'Romanya', 44.427, 26.103], ['romanya', 'Romanya', 44.427, 26.103],
    ['hollanda', 'Hollanda', 52.368, 4.904], ['avusturya', 'Avusturya', 48.208, 16.374],
    ['karadağ', 'Karadağ', 42.430, 19.259], ['gürcistan', 'Gürcistan', 41.715, 44.827],
    ['prag', 'Çekya', 50.076, 14.438], ['çekya', 'Çekya', 50.076, 14.438]
  ];

  const capTR = s => s ? s.charAt(0).toLocaleUpperCase('tr') + s.slice(1) : '';
  const norm = s => String(s || '').toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
    .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a');

  const hasWord = (raw, kw) => kw.length <= 4
    ? new RegExp('(?:^|[^a-zçğıöşüâîû])' + kw + '(?:$|[^a-zçğıöşüâîû])').test(raw)
    : raw.includes(kw);

  function geocode(konum, ad) {
    const raw = (String(konum || '') + ' ' + String(ad || '')).toLocaleLowerCase('tr');
    if (!raw.trim()) return null;
    for (const [kw, ulke, lat, lon] of YURTDISI) {
      if (hasWord(raw, kw)) return { lat, lon, abroad: ulke, il: 'Yurtdışı (' + ulke + ')', ilce: capTR(kw), label: konum || ulke };
    }
    for (const [k, ll] of Object.entries(IST_ILCE)) {
      if (hasWord(raw, k)) return { lat: ll[0], lon: ll[1], ist: true, il: 'İstanbul', ilce: capTR(k), label: konum || ('İstanbul / ' + capTR(k)) };
    }
    for (const [k, ll] of Object.entries(TR_YER)) {
      if (hasWord(raw, k)) return { lat: ll[0], lon: ll[1], ist: ll[2] === 'İstanbul', il: ll[2], ilce: capTR(k), label: konum || ll[2] };
    }
    return null;
  }

  // Bölge önayarları: [minLon, maxLon, minLat, maxLat]
  const REGIONS = {
    tr:  { ad: 'Türkiye',      box: [25.6, 44.8, 35.8, 42.2], bounds: [[35.85, 25.85], [42.15, 44.70]] },
    ist: { ad: 'İstanbul',     box: [28.45, 29.65, 40.78, 41.32], bounds: [[40.82, 28.56], [41.25, 29.42]] },
    ank: { ad: 'Ankara',       box: [32.40, 33.20, 39.70, 40.20], bounds: [[39.77, 32.56], [40.14, 33.05]] },
    ege: { ad: 'İzmir & Ege',  box: [26.05, 29.60, 36.45, 39.85], bounds: [[36.55, 26.20], [39.72, 29.35]] },
    ant: { ad: 'Akdeniz',      box: [29.40, 36.50, 36.05, 37.35], bounds: [[36.25, 29.65], [37.25, 35.65]] }
  };

  function inBox(g, b) { return g && !g.abroad && g.lon >= b[0] && g.lon <= b[1] && g.lat >= b[2] && g.lat <= b[3]; }

  // Aynı ilçe koordinatına düşen varlıkları yakınlaşınca altın açıyla ayır (üst üste binmesin!)
  function prepareCoords(pins) {
    const groups = new Map();
    for (const p of pins) {
      if (!p.geo || p.geo.lat == null || p.geo.lon == null) continue;
      const key = p.geo.lat.toFixed(4) + ',' + p.geo.lon.toFixed(4);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(p);
    }
    const golden = 2.399963229728653;
    for (const arr of groups.values()) {
      if (arr.length === 1) {
        arr[0]._lat = arr[0].geo.lat;
        arr[0]._lon = arr[0].geo.lon;
      } else {
        arr.sort((a, b) => (b.deger || 0) - (a.deger || 0));
        arr.forEach((p, idx) => {
          if (idx === 0) {
            p._lat = p.geo.lat;
            p._lon = p.geo.lon;
          } else {
            const rad = 0.0042 * Math.sqrt(idx);
            const ang = idx * golden;
            p._lat = p.geo.lat + Math.sin(ang) * rad;
            p._lon = p.geo.lon + Math.cos(ang) * rad * 1.32;
          }
        });
      }
    }
  }

  function kisaPara(v, tl) {
    if (!v || v <= 0) return '';
    return tl(v).replace(/\s*TL$/i, '').replace(/\s*\$$/, '$');
  }

  function hexAlpha(col, a) {
    if (!col || !col.startsWith('#') || col.length !== 7) return col || '#3b82f6';
    const r = parseInt(col.slice(1, 3), 16), g = parseInt(col.slice(3, 5), 16), b = parseInt(col.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  function renderMap(container, pins, opts) {
    if (!container) return;
    // Önceki Leaflet haritası ve gözlemciyi temizle
    if (container._gmapCleanup) { try { container._gmapCleanup(); } catch (_) {} container._gmapCleanup = null; }

    const { turR, turA, tl, esc, yz0, onClick, defaultView } = opts;
    const mapped = pins.filter(p => p.geo && p.geo.lat != null && p.geo.lon != null);
    const trPins = mapped.filter(p => !p.geo.abroad);
    const istPins = trPins.filter(p => inBox(p.geo, REGIONS.ist.box));
    const ankPins = trPins.filter(p => inBox(p.geo, REGIONS.ank.box));
    const egePins = trPins.filter(p => inBox(p.geo, REGIONS.ege.box));
    const antPins = trPins.filter(p => inBox(p.geo, REGIONS.ant.box));
    const abroadPins = mapped.filter(p => p.geo.abroad);
    const unmapped = pins.filter(p => !p.geo || p.geo.lat == null);

    if (!mapped.length) {
      container.innerHTML = '<p class="mut sm">Bu portföyde haritalanabilir konum bilgisi bulunamadı.</p>';
      return;
    }

    prepareCoords(mapped);

    const istRatio = trPins.length ? istPins.length / trPins.length : 0;
    let mode = defaultView || (istPins.length >= 2 && istRatio >= 0.72 ? 'ist' : 'tr');
    let turFilter = 'tumu';
    let basemap = 'auto'; // 'auto' (Dark/Light tema uyumlu) | 'sat' (Uydu)
    let selItems = null;
    let selTitle = '';
    let sideQuery = '';

    if (opts.focusCity) {
      const fc = norm(opts.focusCity);
      if (fc.includes('istanbul') && istPins.length) mode = 'ist';
      else if (fc.includes('ankara') && ankPins.length >= 2) mode = 'ank';
      else if (/izmir|mugla|bodrum|marmaris|fethiye|aydin|denizli|manisa|balikesir|cesme/.test(fc) && egePins.length >= 2) mode = 'ege';
      else if (/antalya|mersin|adana|belek|kemer|alanya/.test(fc) && antPins.length >= 2) mode = 'ant';
      const esles = mapped.filter(p => norm(p.geo.il).includes(fc) || norm(p.geo.ilce || '').includes(fc) || norm(p.konum || '').includes(fc));
      if (esles.length) { selItems = esles; selTitle = opts.focusCity; }
    }

    const turlar = [...new Set(mapped.map(p => p.tur || 'diger'))];

    // Ana iskeleti kur (Leaflet tuvali bir kez oluşturulur; filtre/arama değişince harita sıfırlanmadan güncellenir!)
    container.innerHTML = `
      <div class="gmap-sum" id="gmSum"></div>
      <div class="gmap-bar">
        <div class="seg gmap-mod" id="gmMods"></div>
        <div class="pfil gmap-tf" id="gmTurs" style="margin:0"></div>
      </div>
      <div class="gmap-split">
        <div class="gmap-wrap">
          <div class="gmap-canvas" id="gmCanvas"></div>
          <div class="gmap-flt-tr">
            <div class="gmap-style-seg" id="gmStyle">
              <button type="button" class="on" data-bs="auto" title="Tema uyumlu sade harita">Harita</button>
              <button type="button" data-bs="street" title="Detaylı yol ve mahalle haritası">Sokak</button>
              <button type="button" data-bs="sat" title="Gerçek uydu görüntüsü + yer adları">Uydu</button>
            </div>
            <button type="button" class="gmap-ico-btn" id="gmFit" title="Tüm aktif varlıkları ekrana sığdır">⌖</button>
          </div>
          <div class="gmap-zctl">
            <button type="button" id="gmZin" title="Yakınlaştır">+</button>
            <button type="button" id="gmZout" title="Uzaklaştır">−</button>
          </div>
          <div class="gmap-hint-bl" id="gmZoomLbl"></div>
        </div>
        <aside class="gmap-side">
          <div class="gmap-shd" id="gmSideHd"></div>
          <div class="gmap-ssearch"><input type="search" id="gmSearch" placeholder="İl, ilçe, proje veya hisse ara…" autocomplete="off"></div>
          <div class="gmap-slist" id="gmSideList"></div>
        </aside>
      </div>
      <div id="gmAbroad"></div>
      <p class="sm mut" style="margin:8px 0 0">Fare tekerleği ile yakınlaştırın, <b>Uydu</b> görünümüyle gerçek araziyi inceleyin. Kümeye tıklayınca hem yakınlaşır hem sağ listede fotoğraflı varlıklar açılır; tekli noktaya tıklayınca değerleme ve stok kartı açılır.${unmapped.length ? ` (${unmapped.length} kalemde konum belirtilmemiş)` : ''}</p>
    `;

    const elSum = container.querySelector('#gmSum');
    const elMods = container.querySelector('#gmMods');
    const elTurs = container.querySelector('#gmTurs');
    const elCanvas = container.querySelector('#gmCanvas');
    const elStyle = container.querySelector('#gmStyle');
    const elFit = container.querySelector('#gmFit');
    const elZin = container.querySelector('#gmZin');
    const elZout = container.querySelector('#gmZout');
    const elZoomLbl = container.querySelector('#gmZoomLbl');
    const elSideHd = container.querySelector('#gmSideHd');
    const elSearch = container.querySelector('#gmSearch');
    const elSideList = container.querySelector('#gmSideList');
    const elAbroad = container.querySelector('#gmAbroad');

    // Leaflet yüklü değilse güvenli uyarı
    if (!global.L) {
      elCanvas.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:var(--mut);padding:24px;text-align:center">Harita motoru yüklenemedi. Sayfayı yenileyin.</div>';
      return;
    }

    const L = global.L;
    const isDark = () => document.documentElement.getAttribute('data-tema') === 'koyu';

    const map = L.map(elCanvas, {
      zoomControl: false,
      attributionControl: true,
      preferCanvas: false,
      minZoom: 3,
      maxZoom: 18,
      zoomSnap: 0.5,
      wheelPxPerZoomLevel: 90
    });
    map.attributionControl.setPrefix('');

    const TILES = {
      darkBase: () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18, maxNativeZoom: 16, attribution: '© Esri · HERE · Garmin · OSM'
      }),
      darkRef: () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18, maxNativeZoom: 16, pane: 'overlayPane', opacity: 0.92
      }),
      lightBase: () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18, maxNativeZoom: 16, attribution: '© Esri · HERE · Garmin · OSM'
      }),
      lightRef: () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18, maxNativeZoom: 16, pane: 'overlayPane', opacity: 0.92
      }),
      street: () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18, maxNativeZoom: 17, attribution: '© Esri · World Street Map'
      }),
      satImg: () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18, maxNativeZoom: 17, attribution: '© Esri · World Imagery'
      }),
      satLbl: () => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18, maxNativeZoom: 16, pane: 'overlayPane', opacity: 0.95
      })
    };

    let activeTileLayers = [];
    const applyBasemap = () => {
      activeTileLayers.forEach(ly => map.removeLayer(ly));
      activeTileLayers = [];
      if (basemap === 'sat') {
        activeTileLayers = [TILES.satImg().addTo(map), TILES.satLbl().addTo(map)];
      } else if (basemap === 'street') {
        activeTileLayers = [TILES.street().addTo(map)];
      } else {
        activeTileLayers = isDark()
          ? [TILES.darkBase().addTo(map), TILES.darkRef().addTo(map)]
          : [TILES.lightBase().addTo(map), TILES.lightRef().addTo(map)];
      }
      elStyle.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.bs === basemap));
    };
    applyBasemap();

    // Tema (Koyu / Açık) değişince harita katmanını da anında senkronize et (PDF yazdırmada gereksiz yükleme yapma)
    const themeObs = new MutationObserver(() => {
      if (document.documentElement.classList.contains('printing')) return;
      if (basemap === 'auto') applyBasemap();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

    const markerLayer = L.layerGroup().addTo(map);
    const pinMarkerMap = new Map(); // pin -> leaflet marker (yan panelden odaklamak için)

    const getFiltered = () => {
      const filt = p => turFilter === 'tumu' || (p.tur || 'diger') === turFilter;
      return {
        all: mapped.filter(filt),
        tr: trPins.filter(filt),
        ist: istPins.filter(filt),
        ank: ankPins.filter(filt),
        ege: egePins.filter(filt),
        ant: antPins.filter(filt),
        abroad: abroadPins.filter(filt)
      };
    };

    const fitPins = (arr, maxZ, animate) => {
      if (!arr || !arr.length) return;
      if (arr.length === 1) {
        map.setView([arr[0]._lat, arr[0]._lon], Math.min(maxZ || 13, 13), { animate: !!animate, duration: 0.65 });
        return;
      }
      const b = L.latLngBounds(arr.map(p => [p._lat, p._lon]));
      if (!b.isValid()) return;
      if (b.getNorthEast().distanceTo(b.getSouthWest()) < 400) {
        map.setView(b.getCenter(), Math.min(maxZ || 13, 13), { animate: !!animate, duration: 0.65 });
      } else {
        const optsFit = { padding: [36, 36], maxZoom: maxZ || 13, animate: !!animate, duration: 0.65 };
        animate ? map.flyToBounds(b, optsFit) : map.fitBounds(b, optsFit);
      }
    };

    const flyToMode = (m, animate) => {
      const f = getFiltered();
      if (m === 'abroad' && f.abroad.length) { fitPins(f.abroad, 6, animate); return; }
      if (m === 'ist') { animate ? map.flyToBounds(REGIONS.ist.bounds, { padding: [20, 20], duration: 0.65 }) : map.fitBounds(REGIONS.ist.bounds, { padding: [20, 20] }); return; }
      if (m === 'ank') { animate ? map.flyToBounds(REGIONS.ank.bounds, { padding: [24, 24], duration: 0.65 }) : map.fitBounds(REGIONS.ank.bounds, { padding: [24, 24] }); return; }
      if (m === 'ege') { animate ? map.flyToBounds(REGIONS.ege.bounds, { padding: [20, 20], duration: 0.65 }) : map.fitBounds(REGIONS.ege.bounds, { padding: [20, 20] }); return; }
      if (m === 'ant') { animate ? map.flyToBounds(REGIONS.ant.bounds, { padding: [20, 20], duration: 0.65 }) : map.fitBounds(REGIONS.ant.bounds, { padding: [20, 20] }); return; }
      // Türkiye görünümü: eğer tek şirket seçili ve az il varsa yine Türkiye çerçevesini dengeli göster
      animate ? map.flyToBounds(REGIONS.tr.bounds, { padding: [18, 18], duration: 0.65 }) : map.fitBounds(REGIONS.tr.bounds, { padding: [18, 18] });
    };

    const makeSingleTip = p => `
      <div class="gmap-pop">
        ${p.img ? `<img class="gmap-pop-img" src="${esc(p.img)}" alt="" onerror="this.remove()">` : ''}
        <div class="gmap-pop-body">
          <div class="gmap-pop-top">
            ${p.kod ? `<span class="gmap-skod">${esc(p.kod)}</span>` : ''}
            <span class="gmap-pop-tur"><i style="background:${turR(p.tur || 'diger')}"></i>${esc(turA(p.tur || 'diger'))}</span>
          </div>
          <b>${esc(p.ad)}</b>
          <div class="gmap-pop-loc">${esc(p.konum || p.geo.label)}</div>
          ${p.deger > 0 || p.alt ? `<div class="gmap-pop-val">${p.deger > 0 ? `<b>${tl(p.deger)}</b>` : ''}${p.alt ? `<span>${esc(p.alt)}</span>` : ''}</div>` : ''}
          <div class="gmap-pop-cta">Detay ve fotoğraf için tıkla →</div>
        </div>
      </div>`;

    const makeClusterTip = (c, lbl) => {
      const top = c.items.slice().sort((a, b) => (b.deger || 0) - (a.deger || 0)).slice(0, 4);
      return `<div class="gmap-pop gmap-pop-cl">
        <div class="gmap-pop-body">
          <b>${esc(lbl)} · ${c.items.length} varlık</b>
          ${c.deger > 0 ? `<div class="gmap-pop-val"><b>Toplam ${tl(c.deger)}</b></div>` : ''}
          <div class="gmap-pop-list">${top.map(x => `<div>${x.kod ? `<span class="gmap-skod">${esc(x.kod)}</span> ` : ''}${esc(x.ad.slice(0, 30))}${x.deger > 0 ? ` <em>${kisaPara(x.deger, tl)}</em>` : ''}</div>`).join('')}</div>
          ${c.items.length > 4 ? `<div class="gmap-pop-loc">+${c.items.length - 4} diğer varlık</div>` : ''}
          <div class="gmap-pop-cta">Yakınlaşmak & listelemek için tıkla →</div>
        </div>
      </div>`;
    };

    const drawMarkers = () => {
      markerLayer.clearLayers();
      pinMarkerMap.clear();
      const f = getFiltered();
      const active = f.all;
      if (!active.length) return;

      const z = map.getZoom();
      elZoomLbl.textContent = z >= 12 ? 'İlçe / Sokak düzeyi' : z >= 9 ? 'Şehir düzeyi' : 'Ülke / Bölge düzeyi';

      // Piksel bazlı akıllı kümeleme: yakınlaşınca (z >= 13) her pin tek tek açılır!
      const distPx = z >= 13 ? 0 : z >= 11 ? 28 : z >= 9 ? 38 : z >= 7 ? 52 : 66;
      const clusters = [];
      if (distPx === 0) {
        for (const p of active) clusters.push({ lat: p._lat, lon: p._lon, items: [p], deger: p.deger || 0 });
      } else {
        for (const p of active) {
          const pt = map.latLngToContainerPoint([p._lat, p._lon]);
          let best = null, bd = distPx;
          for (const c of clusters) {
            const d = Math.hypot(c.px - pt.x, c.py - pt.y);
            if (d < bd) { bd = d; best = c; }
          }
          if (best) {
            const n = best.items.length;
            best.px = (best.px * n + pt.x) / (n + 1);
            best.py = (best.py * n + pt.y) / (n + 1);
            best.lat = (best.lat * n + p._lat) / (n + 1);
            best.lon = (best.lon * n + p._lon) / (n + 1);
            best.items.push(p);
            best.deger += (p.deger || 0);
          } else {
            clusters.push({ px: pt.x, py: pt.y, lat: p._lat, lon: p._lon, items: [p], deger: p.deger || 0 });
          }
        }
      }

      const maxVal = Math.max(1, ...clusters.map(c => c.deger || 0));

      for (const c of clusters) {
        const n = c.items.length;
        const tc = {};
        for (const it of c.items) { const t = it.tur || 'diger'; tc[t] = (tc[t] || 0) + (it.deger || 1); }
        const domTur = Object.entries(tc).sort((a, b) => b[1] - a[1])[0]?.[0] || 'diger';
        const col = turR(domTur);

        if (n === 1) {
          const p = c.items[0];
          const sz = p.deger > 0 ? Math.round(Math.max(14, Math.min(24, 14 + Math.sqrt(p.deger / maxVal) * 10))) : 15;
          const icon = L.divIcon({
            className: 'gmap-mwrap',
            html: `<div class="gmap-dot" style="width:${sz}px;height:${sz}px;background:${col};box-shadow:0 0 0 4px ${hexAlpha(col, 0.28)},0 2px 10px rgba(0,0,0,.45)"></div>`,
            iconSize: [sz, sz],
            iconAnchor: [sz / 2, sz / 2]
          });
          const m = L.marker([p._lat, p._lon], { icon, riseOnHover: true }).addTo(markerLayer);
          m.bindTooltip(makeSingleTip(p), { direction: 'top', offset: [0, -sz / 2 - 4], opacity: 1, className: 'gmap-ltip' });
          m.on('click', () => { if (onClick) onClick(p); });
          pinMarkerMap.set(p, m);
        } else {
          // Baskın il / ilçe etiketi
          const lc = {};
          for (const it of c.items) {
            const k = z >= 9 ? (it.geo.ilce || it.geo.il) : it.geo.il;
            lc[k] = (lc[k] || 0) + 1;
          }
          const lbl = Object.entries(lc).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Bölge';
          const sz = Math.round(Math.min(44, Math.max(28, 24 + Math.log2(n) * 3.8)));
          const valBadge = c.deger >= 1e7 && z <= 8 ? `<span class="gmap-csub">${esc(kisaPara(c.deger, tl))}</span>` : '';
          const icon = L.divIcon({
            className: 'gmap-mwrap',
            html: `<div class="gmap-orb" style="width:${sz}px;height:${sz}px;background:${col};box-shadow:0 0 0 6px ${hexAlpha(col, 0.25)},0 4px 16px rgba(0,0,0,.45)"><b>${n}</b></div>${valBadge}`,
            iconSize: [sz, sz],
            iconAnchor: [sz / 2, sz / 2]
          });
          const m = L.marker([c.lat, c.lon], { icon, riseOnHover: true }).addTo(markerLayer);
          m.bindTooltip(makeClusterTip(c, lbl), { direction: 'top', offset: [0, -sz / 2 - 4], opacity: 1, className: 'gmap-ltip' });
          m.on('click', () => {
            selItems = c.items;
            selTitle = lbl;
            renderSide();
            // Eğer noktalar yayılmışsa veya yeterince yakın değilse pürüzsüzce yakınlaş!
            const b = L.latLngBounds(c.items.map(x => [x._lat, x._lon]));
            if (map.getZoom() < 12) {
              if (b.getNorthEast().distanceTo(b.getSouthWest()) > 600) {
                map.flyToBounds(b, { padding: [55, 55], maxZoom: 13.5, duration: 0.65 });
              } else {
                map.flyTo([c.lat, c.lon], Math.min(13.5, Math.max(map.getZoom() + 2.5, 11.5)), { duration: 0.6 });
              }
            }
          });
        }
      }
    };

    const renderSide = () => {
      const f = getFiltered();
      const active = f.all;
      const q = norm(sideQuery.trim());

      // Arama yazıldıysa doğrudan tüm eşleşen varlıkları fotoğraflı listele
      if (q) {
        const matches = active.filter(p =>
          norm(p.ad).includes(q) || norm(p.kod || '').includes(q) ||
          norm(p.geo.il).includes(q) || norm(p.geo.ilce || '').includes(q) ||
          norm(p.konum || '').includes(q) || norm(turA(p.tur || 'diger')).includes(q)
        ).sort((a, b) => (b.deger || 0) - (a.deger || 0));
        elSideHd.innerHTML = `<b>Arama: "${esc(sideQuery.trim())}" (${matches.length})</b><button type="button" class="mini" id="gmClrQ">Temizle</button>`;
        const clr = elSideHd.querySelector('#gmClrQ');
        if (clr) clr.onclick = () => { sideQuery = ''; elSearch.value = ''; renderSide(); };
        renderAssetList(matches);
        return;
      }

      if (selItems) {
        const filtSet = new Set(active);
        const list = selItems.filter(x => filtSet.has(x)).sort((a, b) => (b.deger || 0) - (a.deger || 0));
        const tot = list.reduce((a, x) => a + (x.deger || 0), 0);
        elSideHd.innerHTML = `<div style="min-width:0"><b>${esc(selTitle)} · ${list.length} varlık</b>${tot > 0 ? `<div class="mut" style="font-size:11px;font-weight:400">toplam ${tl(tot)}</div>` : ''}</div><button type="button" class="mini" id="gmBack" style="flex:0 0 auto">← Bölgeler</button>`;
        elSideHd.querySelector('#gmBack').onclick = () => { selItems = null; renderSide(); };
        renderAssetList(list);
        return;
      }

      // Varsayılan görünüm: İllere (veya İstanbul modunda ilçelere) göre pay çubuklu dağılım
      const byIl = {};
      let totVal = 0;
      const inIstView = mode === 'ist' || map.getZoom() >= 10 && map.getBounds().intersects(REGIONS.ist.bounds) && active.filter(p => p.geo.ist).length >= active.length * 0.6;
      for (const p of active) {
        const k = inIstView && p.geo.ist ? (p.geo.ilce || 'İstanbul') : (p.geo.il || 'Diğer');
        if (!byIl[k]) byIl[k] = { ad: k, items: [], deger: 0, tc: {} };
        byIl[k].items.push(p);
        byIl[k].deger += (p.deger || 0);
        const t = p.tur || 'diger';
        byIl[k].tc[t] = (byIl[k].tc[t] || 0) + (p.deger || 1);
        totVal += (p.deger || 0);
      }
      const ilList = Object.values(byIl).sort((a, b) => (b.deger - a.deger) || (b.items.length - a.items.length));
      const maxDeger = Math.max(1, ...ilList.map(x => x.deger || x.items.length));

      elSideHd.innerHTML = `<b>${inIstView ? 'İstanbul ilçeleri' : 'İllere göre dağılım'} (${ilList.length})</b><span class="mut sm">Tıkla: odaklan</span>`;
      elSideList.innerHTML = ilList.slice(0, 40).map((il, idx) => {
        const domTur = Object.entries(il.tc).sort((a, b) => b[1] - a[1])[0]?.[0] || 'diger';
        const col = turR(domTur);
        const pay = totVal > 0 && il.deger > 0 ? il.deger / totVal : (active.length ? il.items.length / active.length : 0);
        const barW = Math.max(4, Math.round(((il.deger > 0 ? il.deger : il.items.length) / maxDeger) * 100));
        return `<button type="button" class="gmap-sitem gmap-ilitem" data-ilidx="${idx}">
          <span class="gmap-sdot" style="background:${col};box-shadow:0 0 0 3px ${hexAlpha(col, 0.22)}"></span>
          <div class="gmap-stxt">
            <div class="gmap-ilrow"><b>${esc(il.ad)}</b><span class="gmap-ilpct">${yz0 ? yz0(pay) : il.items.length}</span></div>
            <small>${il.items.length} varlık / proje${il.deger > 0 ? ' · ' + tl(il.deger) : ''}</small>
            <div class="gmap-barw"><i style="width:${barW}%;background:${col}"></i></div>
          </div>
        </button>`;
      }).join('');

      elSideList.querySelectorAll('[data-ilidx]').forEach(b => {
        b.onclick = () => {
          const il = ilList[+b.dataset.ilidx];
          if (!il) return;
          selItems = il.items;
          selTitle = il.ad;
          renderSide();
          fitPins(il.items, 12.5, true);
        };
      });
    };

    const renderAssetList = (list) => {
      if (!list.length) {
        elSideList.innerHTML = '<div class="mut sm" style="padding:18px 10px;text-align:center">Eşleşen varlık bulunamadı.</div>';
        return;
      }
      elSideList.innerHTML = list.slice(0, 80).map((it, idx) => `
        <div class="gmap-acard" data-sidx="${idx}">
          <button type="button" class="gmap-acard-main">
            ${it.img ? `<img class="gmap-sthumb" src="${esc(it.img)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="gmap-sdot" style="background:${turR(it.tur || 'diger')}"></span>`}
            <div class="gmap-stxt">
              <b>${it.kod ? `<span class="gmap-skod">${esc(it.kod)}</span> ` : ''}${esc(it.ad)}</b>
              <small>${esc(it.konum || it.geo.label)} · ${esc(turA(it.tur || 'diger'))}</small>
              ${it.deger > 0 || it.alt ? `<div class="gmap-aval">${it.deger > 0 ? `<b>${tl(it.deger)}</b>` : ''}${it.alt ? `<span>${esc(it.alt)}</span>` : ''}</div>` : ''}
            </div>
          </button>
          <button type="button" class="gmap-afly" title="Haritada göster" aria-label="Haritada göster">⌖</button>
        </div>`).join('');

      elSideList.querySelectorAll('.gmap-acard').forEach(row => {
        const it = list[+row.dataset.sidx];
        row.querySelector('.gmap-acard-main').onclick = () => { if (it && onClick) onClick(it); };
        row.querySelector('.gmap-afly').onclick = e => {
          e.stopPropagation();
          if (!it) return;
          map.flyTo([it._lat, it._lon], 14, { duration: 0.65 });
          map.once('moveend', () => {
            const mk = pinMarkerMap.get(it);
            if (mk) mk.openTooltip();
          });
        };
      });
    };

    const renderChrome = () => {
      const f = getFiltered();
      const ilMap = {};
      let totVal = 0;
      for (const p of f.all) {
        const k = p.geo.il || 'Diğer';
        if (!ilMap[k]) ilMap[k] = { ad: k, deger: 0, n: 0 };
        ilMap[k].deger += (p.deger || 0);
        ilMap[k].n++;
        totVal += (p.deger || 0);
      }
      const top3 = Object.values(ilMap).sort((a, b) => (b.deger - a.deger) || (b.n - a.n)).slice(0, 3);
      if (totVal > 0 && top3.length) {
        elSum.style.display = '';
        elSum.innerHTML = `<span><b>${f.all.length}</b> haritalı varlık · toplam <b>${tl(totVal)}</b></span><span class="mut">En yoğun: ${top3.map(x => `${esc(x.ad)} <b>${yz0 ? yz0(x.deger / totVal) : x.n}</b>`).join(' · ')}</span>`;
      } else {
        elSum.style.display = 'none';
      }

      const modBtns = [
        ['tr', `Türkiye (${f.tr.length})`],
        istPins.length ? ['ist', `İstanbul (${f.ist.length})`] : null,
        ankPins.length >= 2 ? ['ank', `Ankara (${f.ank.length})`] : null,
        egePins.length >= 2 ? ['ege', `İzmir & Ege (${f.ege.length})`] : null,
        antPins.length >= 2 ? ['ant', `Akdeniz (${f.ant.length})`] : null,
        abroadPins.length ? ['abroad', `Yurtdışı (${f.abroad.length})`] : null
      ].filter(Boolean);
      elMods.innerHTML = modBtns.map(([k, ad]) => `<button type="button" class="${mode === k ? 'on' : ''}" data-gm="${k}">${ad}</button>`).join('');
      elMods.querySelectorAll('[data-gm]').forEach(b => {
        b.onclick = () => {
          mode = b.dataset.gm;
          selItems = null;
          renderChrome();
          flyToMode(mode, true);
          renderSide();
        };
      });

      if (turlar.length > 1) {
        elTurs.style.display = '';
        elTurs.innerHTML = `<button type="button" class="${turFilter === 'tumu' ? 'on' : ''}" data-gt="tumu">Tümü</button>` +
          turlar.map(t => `<button type="button" class="${turFilter === t ? 'on' : ''}" data-gt="${t}"><i class="dot" style="background:${turR(t)};margin-right:4px"></i>${esc(turA(t))}</button>`).join('');
        elTurs.querySelectorAll('[data-gt]').forEach(b => {
          b.onclick = () => {
            turFilter = b.dataset.gt;
            selItems = null;
            renderChrome();
            drawMarkers();
            renderSide();
          };
        });
      } else {
        elTurs.style.display = 'none';
      }

      if (f.abroad.length) {
        const ulkeler = [...new Set(f.abroad.map(p => p.geo.abroad))];
        const chipsHtml = f.abroad.map((p, i) => `<button type="button" class="mini gmap-ab" data-ab="${i}"><i class="dot" style="background:${turR(p.tur || 'diger')};margin-right:4px"></i>${esc(p.kod ? p.kod + ' · ' : '')}${esc(p.ad.slice(0, 32))} (${esc(p.geo.abroad)})${p.deger > 0 ? ' · ' + tl(p.deger) : ''}</button>`).join(' ');
        elAbroad.innerHTML = f.abroad.length > 6
          ? `<details class="gmap-ab-det"><summary><span><b>Yurtdışı varlıklar (${f.abroad.length})</b> · <span class="mut">${esc(ulkeler.join(', '))}</span></span><span class="mut sm">Listeyi aç / haritada odakla ▾</span></summary><div class="gmap-abroad">${chipsHtml}</div></details>`
          : `<div class="gmap-abroad"><span class="mut sm"><b>Yurtdışı varlıklar (${f.abroad.length}):</b></span> ${chipsHtml}</div>`;
        elAbroad.querySelectorAll('.gmap-ab').forEach(b => {
          b.onclick = () => {
            const p = f.abroad[+b.dataset.ab];
            if (!p) return;
            mode = 'abroad';
            renderChrome();
            map.flyTo([p._lat, p._lon], 11, { duration: 0.7 });
            map.once('moveend', () => {
              const mk = pinMarkerMap.get(p);
              if (mk) mk.openTooltip();
            });
          };
        });
      } else {
        elAbroad.innerHTML = '';
      }
    };

    // Olay bağlantıları
    elStyle.querySelectorAll('button').forEach(b => { b.onclick = () => { basemap = b.dataset.bs; applyBasemap(); }; });
    elFit.onclick = () => {
      const f = getFiltered();
      fitPins(f.tr.length ? f.tr : f.all, 12, true);
    };
    elZin.onclick = () => map.zoomIn();
    elZout.onclick = () => map.zoomOut();
    elSearch.oninput = () => { sideQuery = elSearch.value; renderSide(); };

    let zt = null;
    map.on('zoomend', () => { clearTimeout(zt); zt = setTimeout(drawMarkers, 30); });

    // İlk çizim ve konumlandırma
    renderChrome();
    if (opts.focusCity && selItems && selItems.length) {
      fitPins(selItems, 12, false);
    } else if (defaultView === 'tr' || (!defaultView && trPins.length > 40)) {
      flyToMode(mode, false);
    } else {
      // Tek şirket görünümünde: varlıkların tümüne akıllıca odaklan
      const f = getFiltered();
      if (mode === 'ist' && f.ist.length) fitPins(f.ist, 12, false);
      else if (f.tr.length) fitPins(f.tr, 10, false);
      else fitPins(f.all, 6, false);
    }
    drawMarkers();
    renderSide();

    // Container gizli sekmeden görünür olunca Leaflet boyutunu yenile
    const ro = new ResizeObserver(() => { map.invalidateSize({ animate: false }); });
    ro.observe(elCanvas);
    setTimeout(() => map.invalidateSize({ animate: false }), 120);

    container._gmapCleanup = () => {
      clearTimeout(zt);
      themeObs.disconnect();
      ro.disconnect();
      map.remove();
    };
  }

  global.GYO_GEO = { geocode, renderMap };
})(window);
