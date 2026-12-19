// GYO Masası — Çevrimdışı Türkiye, İstanbul, Ankara & Ege İnteraktif Portföy Haritası (v2)
(function (global) {
  'use strict';

  const IST_ILCE = {
    'beşiktaş': [41.043, 29.007], 'dikilitaş': [41.053, 29.002], 'levent': [41.082, 29.012], 'etiler': [41.081, 29.033], 'akmerkez': [41.077, 29.027],
    'şişli': [41.060, 28.987], 'bomonti': [41.057, 28.981], 'nişantaşı': [41.051, 28.994], 'mecidiyeköy': [41.066, 28.996],
    'beyoğlu': [41.036, 28.977], 'karaköy': [41.023, 28.976], 'galata': [41.026, 28.974], 'fındıklı': [41.032, 28.989], 'tahir han': [41.024, 28.976], 'galatasaray': [41.033, 28.978],
    'kağıthane': [41.082, 28.972], 'sarıyer': [41.167, 29.057], 'maslak': [41.112, 29.020], 'istinye': [41.115, 29.055], 'zekeriyaköy': [41.201, 29.028], 'ayazağa': [41.116, 28.994],
    'eyüpsultan': [41.050, 28.933], 'eyüp': [41.050, 28.933], 'flatofis': [41.046, 28.937], 'göktürk': [41.179, 28.888], 'kemerburgaz': [41.158, 28.912], 'hasdal': [41.095, 28.948], '5. levent': [41.088, 28.935],
    'fatih': [41.018, 28.949], 'yedikule': [40.994, 28.923], 'zeytinburnu': [40.994, 28.904], 'bayrampaşa': [41.045, 28.902], 'gaziosmanpaşa': [41.065, 28.913],
    'esenler': [41.043, 28.876], 'bağcılar': [41.039, 28.856], 'mahmutbey': [41.056, 28.823], 'güngören': [41.022, 28.872], 'bahçelievler': [41.002, 28.856],
    'bakırköy': [40.980, 28.872], 'ataköy': [40.978, 28.852], 'florya': [40.976, 28.791], 'yeşilköy': [40.962, 28.824],
    'küçükçekmece': [41.004, 28.780], 'halkalı': [41.035, 28.792], 'atakent': [41.044, 28.783],
    'başakşehir': [41.097, 28.802], 'deposite': [41.073, 28.798], 'ikitelli': [41.074, 28.795], 'kayaşehir': [41.116, 28.773], 'bahçeşehir': [41.067, 28.685], 'ispartakule': [41.062, 28.715],
    'avcılar': [40.979, 28.721], 'esenyurt': [41.034, 28.680], 'beylikdüzü': [41.002, 28.641], 'büyükçekmece': [41.020, 28.585], 'hadımköy': [41.158, 28.622], 'arnavutköy': [41.185, 28.740], 'çatalca': [41.143, 28.461], 'silivri': [41.073, 28.246],
    'üsküdar': [41.025, 29.015], 'altunizade': [41.021, 29.042], 'validebağ': [41.014, 29.043], 'çamlıca': [41.027, 29.068], 'acibadem': [41.003, 29.042], 'acıbadem': [41.003, 29.042],
    'kadıköy': [40.990, 29.029], 'kozyatağı': [40.972, 29.098], 'erenköy': [40.972, 29.076], 'göztepe': [40.979, 29.062], 'fikirtepe': [40.995, 29.055], 'bağdat': [40.964, 29.072], 'söğütlüçeşme': [40.991, 29.037], 'bostancı': [40.953, 29.095],
    'ataşehir': [40.983, 29.127], 'finans merkezi': [40.996, 29.109], 'finansşehir': [40.998, 29.115], 'ifm': [40.996, 29.109], 'küçükbakkalköy': [40.981, 29.114], 'şerifali': [41.004, 29.138], 'inkılap': [41.022, 29.112],
    'ümraniye': [41.025, 29.115], 'çakmaklı': [41.018, 29.146], 'çekmeköy': [41.036, 29.176], 'ömerli': [41.095, 29.335],
    'beykoz': [41.134, 29.101], 'paşabahçe': [41.116, 29.095], 'kavacık': [41.092, 29.092], 'riva': [41.222, 29.222],
    'maltepe': [40.935, 29.155], 'dragos': [40.916, 29.148], 'kartal': [40.890, 29.185], 'sancaktepe': [41.003, 29.231], 'sultanbeyli': [40.967, 29.266],
    'pendik': [40.879, 29.258], 'pendorya': [40.886, 29.247], 'kurtköy': [40.915, 29.307], 'tuzla': [40.842, 29.301], 'şile': [41.175, 29.613]
  };

  const TR_YER = {
    'istanbul': [41.015, 28.979, 'İstanbul'], 'ankara': [39.933, 32.859, 'Ankara'], 'çankaya': [39.900, 32.860, 'Ankara'], 'oran': [39.847, 32.838, 'Ankara'], 'incek': [39.825, 32.725, 'Ankara'], 'gölbaşı': [39.792, 32.807, 'Ankara'], 'yenimahalle': [39.972, 32.810, 'Ankara'], 'keçiören': [39.985, 32.866, 'Ankara'], 'etimesgut': [39.946, 32.675, 'Ankara'], 'polatlı': [39.584, 32.147, 'Ankara'], 'kızılcahamam': [40.471, 32.650, 'Ankara'], 'esenboğa': [40.128, 32.995, 'Ankara'], 'alacaatlı': [39.865, 32.688, 'Ankara'], 'çukurambar': [39.910, 32.810, 'Ankara'], 'gop': [39.898, 32.868, 'Ankara'], 'güneypark': [39.868, 32.845, 'Ankara'], 'altınoran': [39.855, 32.842, 'Ankara'],
    'izmir': [38.423, 27.142, 'İzmir'], 'alsancak': [38.438, 27.143, 'İzmir'], 'konak': [38.419, 27.128, 'İzmir'], 'bayraklı': [38.462, 27.167, 'İzmir'], 'karşıyaka': [38.460, 27.110, 'İzmir'], 'bornova': [38.469, 27.216, 'İzmir'], 'urla': [38.323, 26.764, 'İzmir'], 'çeşme': [38.324, 26.303, 'İzmir'], 'alaçatı': [38.281, 26.377, 'İzmir'], 'torbalı': [38.152, 27.362, 'İzmir'], 'gaziemir': [38.322, 27.128, 'İzmir'], 'menemen': [38.607, 27.069, 'İzmir'],
    'antalya': [36.896, 30.713, 'Antalya'], 'belek': [36.862, 31.055, 'Antalya'], 'serik': [36.916, 31.100, 'Antalya'], 'kemer': [36.597, 30.560, 'Antalya'], 'alanya': [36.544, 31.995, 'Antalya'], 'manavgat': [36.786, 31.443, 'Antalya'], 'lara': [36.854, 30.785, 'Antalya'], 'kundu': [36.857, 30.862, 'Antalya'], 'kepez': [36.937, 30.710, 'Antalya'], 'muratpaşa': [36.884, 30.705, 'Antalya'], 'konyaaltı': [36.865, 30.630, 'Antalya'], 'kaş': [36.201, 29.637, 'Antalya'],
    'muğla': [37.215, 28.363, 'Muğla'], 'bodrum': [37.034, 27.430, 'Muğla'], 'marmaris': [36.855, 28.274, 'Muğla'], 'fethiye': [36.651, 29.126, 'Muğla'], 'milas': [37.316, 27.784, 'Muğla'], 'datça': [36.726, 27.686, 'Muğla'], 'dalaman': [36.766, 28.802, 'Muğla'], 'ortaca': [36.839, 28.764, 'Muğla'],
    'bursa': [40.188, 29.061, 'Bursa'], 'nilüfer': [40.214, 28.943, 'Bursa'], 'osmangazi': [40.195, 29.060, 'Bursa'], 'karacabey': [40.214, 28.356, 'Bursa'], 'mudanya': [40.376, 28.882, 'Bursa'], 'inegöl': [40.078, 29.513, 'Bursa'],
    'kocaeli': [40.765, 29.940, 'Kocaeli'], 'izmit': [40.766, 29.917, 'Kocaeli'], 'gebze': [40.802, 29.430, 'Kocaeli'], 'çayırova': [40.825, 29.373, 'Kocaeli'], 'şekerpınar': [40.858, 29.392, 'Kocaeli'], 'dilovası': [40.785, 29.540, 'Kocaeli'], 'kartepe': [40.753, 30.023, 'Kocaeli'], 'körfez': [40.776, 29.736, 'Kocaeli'], 'derince': [40.756, 29.830, 'Kocaeli'],
    'adana': [37.000, 35.321, 'Adana'], 'mersin': [36.812, 34.641, 'Mersin'], 'gaziantep': [37.066, 37.383, 'Gaziantep'], 'konya': [37.874, 32.493, 'Konya'], 'kayseri': [38.731, 35.478, 'Kayseri'], 'eskişehir': [39.776, 30.520, 'Eskişehir'],
    'sakarya': [40.756, 30.378, 'Sakarya'], 'adapazarı': [40.780, 30.403, 'Sakarya'], 'serdivan': [40.762, 30.354, 'Sakarya'], 'sapanca': [40.691, 30.267, 'Sakarya'],
    'tekirdağ': [40.978, 27.511, 'Tekirdağ'], 'çorlu': [41.159, 27.800, 'Tekirdağ'], 'çerkezköy': [41.285, 27.999, 'Tekirdağ'], 'kapaklı': [41.329, 27.977, 'Tekirdağ'], 'süleymanpaşa': [40.978, 27.511, 'Tekirdağ'],
    'balıkesir': [39.648, 27.882, 'Balıkesir'], 'edremit': [39.596, 27.024, 'Balıkesir'], 'altınoluk': [39.570, 26.737, 'Balıkesir'], 'ayvalık': [39.319, 26.693, 'Balıkesir'], 'bandırma': [40.352, 27.976, 'Balıkesir'], 'karesi': [39.652, 27.880, 'Balıkesir'],
    'manisa': [38.619, 27.428, 'Manisa'], 'turgutlu': [38.495, 27.700, 'Manisa'], 'akhisar': [38.918, 27.836, 'Manisa'], 'şehzadeler': [38.613, 27.432, 'Manisa'], 'yunusemre': [38.625, 27.400, 'Manisa'],
    'denizli': [37.776, 29.086, 'Denizli'], 'aydın': [37.856, 27.841, 'Aydın'], 'kuşadası': [37.857, 27.261, 'Aydın'], 'didim': [37.375, 27.267, 'Aydın'],
    'samsun': [41.286, 36.330, 'Samsun'], 'trabzon': [41.002, 39.716, 'Trabzon'], 'ordu': [40.986, 37.879, 'Ordu'], 'rize': [41.020, 40.523, 'Rize'], 'giresun': [40.912, 38.389, 'Giresun'],
    'erzurum': [39.905, 41.265, 'Erzurum'], 'malatya': [38.355, 38.309, 'Malatya'], 'elazığ': [38.674, 39.222, 'Elazığ'], 'diyarbakır': [37.914, 40.230, 'Diyarbakır'], 'şanlıurfa': [37.159, 38.796, 'Şanlıurfa'], 'urfa': [37.159, 38.796, 'Şanlıurfa'],
    'hatay': [36.202, 36.160, 'Hatay'], 'antakya': [36.202, 36.160, 'Hatay'], 'iskenderun': [36.587, 36.173, 'Hatay'], 'kahramanmaraş': [37.585, 36.937, 'Kahramanmaraş'], 'maraş': [37.585, 36.937, 'Kahramanmaraş'], 'adıyaman': [37.764, 38.278, 'Adıyaman'], 'osmaniye': [37.074, 36.247, 'Osmaniye'], 'kilis': [36.718, 37.121, 'Kilis'],
    'van': [38.501, 43.373, 'Van'], 'mardin': [37.312, 40.735, 'Mardin'], 'batman': [37.881, 41.135, 'Batman'], 'siirt': [37.933, 41.950, 'Siirt'], 'şırnak': [37.516, 42.461, 'Şırnak'], 'hakkari': [37.574, 43.740, 'Hakkâri'], 'ağrı': [39.719, 43.050, 'Ağrı'], 'kars': [40.601, 43.097, 'Kars'], 'iğdır': [39.920, 44.045, 'Iğdır'], 'ardahan': [41.110, 42.702, 'Ardahan'], 'artvin': [41.182, 41.818, 'Artvin'], 'erzincan': [39.750, 39.500, 'Erzincan'], 'bingöl': [38.885, 40.498, 'Bingöl'], 'muş': [38.743, 41.506, 'Muş'], 'bitlis': [38.400, 42.109, 'Bitlis'], 'tunceli': [39.108, 39.548, 'Tunceli'],
    'sivas': [39.747, 37.017, 'Sivas'], 'tokat': [40.316, 36.554, 'Tokat'], 'amasya': [40.650, 35.833, 'Amasya'], 'çorum': [40.550, 34.955, 'Çorum'], 'yozgat': [39.818, 34.814, 'Yozgat'], 'kırıkkale': [39.846, 33.515, 'Kırıkkale'], 'kırşehir': [39.142, 34.170, 'Kırşehir'], 'nevşehir': [38.624, 34.723, 'Nevşehir'], 'aksaray': [38.368, 34.037, 'Aksaray'], 'niğde': [37.966, 34.679, 'Niğde'], 'karaman': [37.175, 33.228, 'Karaman'],
    'afyon': [38.750, 30.556, 'Afyonkarahisar'], 'afyonkarahisar': [38.750, 30.556, 'Afyonkarahisar'], 'emirdağ': [39.019, 31.150, 'Afyonkarahisar'], 'kütahya': [39.416, 29.983, 'Kütahya'], 'uşak': [38.682, 29.408, 'Uşak'], 'isparta': [37.764, 30.556, 'Isparta'], 'burdur': [37.720, 30.290, 'Burdur'],
    'bolu': [40.735, 31.606, 'Bolu'], 'düzce': [40.843, 31.156, 'Düzce'], 'zonguldak': [41.456, 31.798, 'Zonguldak'], 'karabük': [41.206, 32.620, 'Karabük'], 'bartın': [41.634, 32.337, 'Bartın'], 'kastamonu': [41.388, 33.782, 'Kastamonu'], 'sinop': [42.023, 35.153, 'Sinop'], 'çankırı': [40.601, 33.613, 'Çankırı'], 'bilecik': [40.145, 29.979, 'Bilecik'], 'yalova': [40.650, 29.266, 'Yalova'], 'çanakkale': [40.155, 26.414, 'Çanakkale'], 'edirne': [41.677, 26.555, 'Edirne'], 'kırklareli': [41.733, 27.225, 'Kırklareli'], 'lüleburgaz': [41.406, 27.359, 'Kırklareli'], 'gümüşhane': [40.460, 39.481, 'Gümüşhane'], 'bayburt': [40.255, 40.224, 'Bayburt']
  };

  const YURTDISI = [
    ['rusya', 'Rusya'], ['moskova', 'Rusya'], ['samara', 'Rusya'], ['kaliningrad', 'Rusya'], ['yaroslavl', 'Rusya'],
    ['almanya', 'Almanya'], ['solingen', 'Almanya'], ['grevenbroich', 'Almanya'], ['frankfurt', 'Almanya'], ['berlin', 'Almanya'], ['münih', 'Almanya'], ['düsseldorf', 'Almanya'],
    ['ispanya', 'İspanya'], ['benalmádena', 'İspanya'], ['mijas', 'İspanya'], ['marbella', 'İspanya'],
    ['kktc', 'KKTC'], ['girne', 'KKTC'], ['lefkoşa', 'KKTC'], ['kıbrıs', 'KKTC'],
    ['ingiltere', 'İngiltere'], ['londra', 'İngiltere'], ['abd', 'ABD'], ['amerika', 'ABD'], ['florida', 'ABD'], ['romanya', 'Romanya'], ['bükreş', 'Romanya'], ['hollanda', 'Hollanda'], ['avusturya', 'Avusturya'], ['karadağ', 'Karadağ'], ['gürcistan', 'Gürcistan'], ['çekya', 'Çekya'], ['prag', 'Çekya']
  ];

  const capTR = s => s ? s.charAt(0).toLocaleUpperCase('tr') + s.slice(1) : '';
  const norm = s => String(s || '').toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
    .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a');

  function geocode(konum, ad) {
    const raw = (String(konum || '') + ' ' + String(ad || '')).toLocaleLowerCase('tr');
    if (!raw.trim()) return null;
    for (const [kw, ulke] of YURTDISI) {
      if (raw.includes(kw)) return { abroad: ulke, il: 'Yurtdışı (' + ulke + ')', label: konum || ulke };
    }
    for (const [k, ll] of Object.entries(IST_ILCE)) {
      if (raw.includes(k)) return { lat: ll[0], lon: ll[1], ist: true, il: 'İstanbul', ilce: capTR(k), label: konum || ('İstanbul / ' + capTR(k)) };
    }
    for (const [k, ll] of Object.entries(TR_YER)) {
      if (raw.includes(k)) return { lat: ll[0], lon: ll[1], ist: ll[2] === 'İstanbul', il: ll[2], ilce: capTR(k), label: konum || ll[2] };
    }
    return null;
  }

  const TR_POLY = [
    [[26.15,39.55],[26.35,40.05],[26.70,40.40],[27.30,40.30],[28.00,40.40],[28.80,40.40],[29.30,40.75],[29.10,41.15],[29.65,41.18],[30.50,41.12],[31.30,41.15],[31.80,41.55],[32.70,41.80],[33.90,42.02],[35.15,42.05],[35.60,41.68],[36.45,41.32],[37.10,41.15],[37.85,41.05],[38.75,40.98],[39.75,41.02],[40.65,41.08],[41.55,41.52],[42.70,41.55],[43.45,41.12],[43.75,40.15],[44.78,39.68],[44.35,39.00],[44.50,37.85],[44.78,37.15],[43.50,37.30],[42.40,37.15],[41.10,37.08],[39.80,36.85],[38.40,36.75],[37.20,36.68],[36.60,36.40],[36.15,35.85],[35.95,36.20],[36.15,36.75],[35.60,36.65],[34.70,36.78],[33.80,36.18],[32.85,36.05],[32.10,36.50],[31.20,36.80],[30.65,36.85],[30.40,36.22],[29.60,36.18],[28.95,36.65],[28.15,36.68],[27.45,36.95],[27.55,37.35],[27.15,37.85],[26.35,38.25],[26.65,38.60],[27.05,38.45],[26.75,38.95],[26.60,39.35],[26.15,39.55]],
    [[26.05,40.65],[26.35,41.25],[26.60,41.80],[27.20,41.98],[28.00,41.95],[28.55,41.45],[29.08,41.22],[29.00,41.00],[28.45,41.02],[27.60,40.98],[27.10,40.60],[26.55,40.35],[26.20,40.08],[26.05,40.65]]
  ];
  const VAN_GOLU = [[42.30,38.48],[42.75,38.75],[43.35,38.95],[43.45,38.62],[43.25,38.36],[42.65,38.30],[42.30,38.48]];
  const TUZ_GOLU = [[33.20,38.95],[33.55,38.80],[33.65,38.48],[33.35,38.42],[33.12,38.72],[33.20,38.95]];
  const IST_POLY = [
    [[28.52,41.29],[29.11,41.24],[29.07,41.16],[29.05,41.09],[29.01,41.04],[28.98,41.01],[28.93,40.99],[28.86,40.97],[28.78,40.97],[28.70,40.98],[28.60,40.98],[28.52,41.02],[28.52,41.29]],
    [[29.14,41.24],[29.58,41.22],[29.58,40.82],[29.32,40.81],[29.27,40.86],[29.21,40.88],[29.15,40.91],[29.10,40.95],[29.03,40.98],[29.01,41.02],[29.05,41.06],[29.09,41.13],[29.14,41.24]]
  ];

  // Görünüm çerçeveleri: [minLon, maxLon, minLat, maxLat]
  const VIEWS = {
    tr:  { ad: 'Türkiye', box: [25.4, 45.2, 35.45, 42.55], polys: TR_POLY, lakes: [VAN_GOLU, TUZ_GOLU], labels: [['İstanbul',41.02,28.98],['Ankara',39.93,32.86],['İzmir',38.42,27.14],['Antalya',36.90,30.71],['Bursa',40.19,29.06],['Adana',37.00,35.32],['Gaziantep',37.07,37.38],['Konya',37.87,32.49],['Samsun',41.29,36.33],['Trabzon',41.00,39.72],['Muğla',37.21,28.36],['Kayseri',38.73,35.48],['Malatya',38.35,38.31],['Van',38.50,43.37],['Diyarbakır',37.91,40.23]] },
    ist: { ad: 'İstanbul', box: [28.52, 29.56, 40.81, 41.29], polys: IST_POLY, lakes: [], labels: [['Beşiktaş',41.055,29.005],['Şişli',41.068,28.982],['Sarıyer',41.155,29.045],['Başakşehir',41.105,28.795],['Bakırköy',40.982,28.865],['Esenyurt',41.035,28.675],['Ümraniye',41.032,29.115],['Ataşehir / İFM',40.990,29.120],['Kadıköy',40.985,29.035],['Beykoz',41.135,29.105],['Sancaktepe',41.008,29.235],['Maltepe',40.935,29.160],['Kartal',40.892,29.190],['Pendik',40.882,29.260],['Tuzla',40.845,29.310]] },
    ank: { ad: 'Ankara', box: [32.45, 33.15, 39.72, 40.18], polys: null, lakes: [], labels: [['Çankaya',39.900,32.860],['Oran / Güneypark',39.852,32.842],['İncek',39.825,32.725],['Gölbaşı',39.792,32.807],['Yenimahalle',39.972,32.810],['Etimesgut',39.946,32.675],['Keçiören',39.985,32.866],['Esenboğa',40.128,32.995],['Alacaatlı',39.865,32.688]] },
    ege: { ad: 'İzmir & Ege', box: [26.05, 29.60, 36.45, 39.85], polys: TR_POLY, lakes: [], labels: [['İzmir',38.423,27.142],['Çeşme',38.324,26.303],['Manisa',38.619,27.428],['Balıkesir',39.648,27.882],['Edremit',39.596,27.024],['Aydın',37.856,27.841],['Denizli',37.776,29.086],['Bodrum',37.034,27.430],['Marmaris',36.855,28.274],['Fethiye',36.651,29.126]] }
  };

  function inBox(g, b) { return g && !g.abroad && g.lon >= b[0] && g.lon <= b[1] && g.lat >= b[2] && g.lat <= b[3]; }
  function mkProj(b, W, H) {
    return (lon, lat) => [(lon - b[0]) / (b[1] - b[0]) * W, (b[3] - lat) / (b[3] - b[2]) * H];
  }
  function pathOf(pts, proj) {
    return pts.map((p, i) => { const [x, y] = proj(p[0], p[1]); return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }).join(' ') + ' Z';
  }

  // Yakın noktaları akıllı kümele (cluster): aynı yerde çok pin varsa tek net küme balonu!
  function buildClusters(items, proj, distPx) {
    const pts = items.map(it => { const [x, y] = proj(it.geo.lon, it.geo.lat); return { it, x, y }; });
    const clusters = [];
    for (const p of pts) {
      let best = null, bd = distPx;
      for (const c of clusters) {
        const d = Math.hypot(c.x - p.x, c.y - p.y);
        if (d < bd) { bd = d; best = c; }
      }
      if (best) {
        const n = best.items.length;
        best.x = (best.x * n + p.x) / (n + 1);
        best.y = (best.y * n + p.y) / (n + 1);
        best.items.push(p.it);
        best.deger += (p.it.deger || 0);
      } else {
        clusters.push({ x: p.x, y: p.y, items: [p.it], deger: p.it.deger || 0 });
      }
    }
    return clusters;
  }

  function renderMap(container, pins, opts) {
    if (!container) return;
    const { turR, turA, tl, esc, yz0, onClick, defaultView } = opts;
    const trPins = pins.filter(p => p.geo && !p.geo.abroad);
    const istPins = trPins.filter(p => inBox(p.geo, VIEWS.ist.box));
    const ankPins = trPins.filter(p => inBox(p.geo, VIEWS.ank.box));
    const egePins = trPins.filter(p => inBox(p.geo, VIEWS.ege.box));
    const abroadPins = pins.filter(p => p.geo && p.geo.abroad);
    const unmapped = pins.filter(p => !p.geo);

    if (!trPins.length && !abroadPins.length) {
      container.innerHTML = '<p class="mut sm">Bu portföyde haritalanabilir konum bilgisi bulunamadı.</p>';
      return;
    }

    const istRatio = trPins.length ? istPins.length / trPins.length : 0;
    let mode = defaultView || (istPins.length >= 2 && istRatio >= 0.72 ? 'ist' : 'tr');
    let turFilter = 'tumu';
    let selCluster = null; // seçili küme / il yan listede açılır
    let selTitle = '';
    let zoom = 1, panX = 0, panY = 0;

    // Şehir derin bağlantısı (Ctrl+K arama veya harita kısayolundan)
    if (opts.focusCity) {
      const fc = norm(opts.focusCity);
      if (fc.includes('istanbul') && istPins.length) mode = 'ist';
      else if (fc.includes('ankara') && ankPins.length >= 2) mode = 'ank';
      else if (/izmir|mugla|bodrum|marmaris|fethiye|aydin|denizli|manisa|balikesir|cesme/.test(fc) && egePins.length >= 2) mode = 'ege';
      const esles = pins.filter(p => p.geo && (norm(p.geo.il).includes(fc) || norm(p.geo.ilce || '').includes(fc) || norm(p.konum || '').includes(fc)));
      if (esles.length) { selCluster = esles; selTitle = opts.focusCity; }
    }

    const turlar = [...new Set(pins.map(p => p.tur || 'diger'))];

    const clampPan = (W, H) => {
      const maxX = Math.max(0, (W - W / zoom) / 2), maxY = Math.max(0, (H - H / zoom) / 2);
      panX = Math.max(-maxX, Math.min(maxX, panX));
      panY = Math.max(-maxY, Math.min(maxY, panY));
    };

    const draw = () => {
      const filt = p => turFilter === 'tumu' || (p.tur || 'diger') === turFilter;
      const activeAll = pins.filter(p => p.geo && filt(p));
      const activeTR = trPins.filter(filt);
      const activeIST = istPins.filter(filt);
      const activeANK = ankPins.filter(filt);
      const activeEGE = egePins.filter(filt);
      const activeAbroad = abroadPins.filter(filt);

      const vw = VIEWS[mode] || VIEWS.tr;
      const list = mode === 'ist' ? activeIST : mode === 'ank' ? activeANK : mode === 'ege' ? activeEGE : activeTR;
      const W = 760, H = 400;
      const proj = mkProj(vw.box, W, H);
      clampPan(W, H);

      // Bölge/İl özet tablosu (değer + adet)
      const ilMap = {};
      let totVal = 0;
      for (const p of activeAll) {
        const k = mode === 'ist' ? (p.geo.ilce || 'İstanbul') : (p.geo.il || 'Diğer');
        if (!ilMap[k]) ilMap[k] = { ad: k, items: [], deger: 0 };
        ilMap[k].items.push(p);
        ilMap[k].deger += (p.deger || 0);
        totVal += (p.deger || 0);
      }
      const ilList = Object.values(ilMap).sort((a, b) => (b.deger - a.deger) || (b.items.length - a.items.length));
      const top3 = ilList.slice(0, 3);

      // Kümeleme yarıçapı (çok pinli haritalarda daha düzenli)
      const cDist = list.length > 80 ? 22 / zoom : list.length > 25 ? 16 / zoom : 11 / zoom;
      const clusters = buildClusters(list, proj, cDist);
      const maxVal = Math.max(1, ...clusters.map(c => c.deger || 0));

      const vbW = W / zoom, vbH = H / zoom;
      const vbX = (W - vbW) / 2 + panX, vbY = (H - vbH) / 2 + panY;

      const svg = `<svg viewBox="${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}" class="gmap-svg${zoom > 1 ? ' pan-on' : ''}" role="img" aria-label="Portföy haritası">
        <rect x="-100" y="-100" width="${W + 200}" height="${H + 200}" class="${vw.polys ? 'gmap-sea' : 'gmap-land'}"/>
        ${vw.polys ? vw.polys.map(pl => `<path d="${pathOf(pl, proj)}" class="gmap-land"/>`).join('') : ''}
        ${vw.lakes.map(lk => `<path d="${pathOf(lk, proj)}" class="gmap-lake"/>`).join('')}
        ${mode === 'ist' ? `<text x="${W * 0.49}" y="${H * 0.45}" class="gmap-water-lbl" transform="rotate(-62 ${W * 0.49} ${H * 0.45})">İSTANBUL BOĞAZI</text><text x="${W * 0.35}" y="${H * 0.89}" class="gmap-water-lbl">MARMARA DENİZİ</text>` : ''}
        ${clusters.map((c, idx) => {
          const n = c.items.length;
          const r = (n > 1 ? Math.min(18, 9 + Math.log2(n) * 3.1) : (c.deger > 0 ? Math.max(5.5, Math.min(13.5, 5.5 + Math.sqrt(c.deger / maxVal) * 8)) : 6.2)) / Math.sqrt(zoom);
          // Kümede baskın türün rengi
          const tc = {}; for (const it of c.items) { const t = it.tur || 'diger'; tc[t] = (tc[t] || 0) + (it.deger || 1); }
          const domTur = Object.entries(tc).sort((a, b) => b[1] - a[1])[0]?.[0] || 'diger';
          const fill = turR(domTur);
          return `<g class="gmap-cl" data-cidx="${idx}">
            <circle class="gmap-pin" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}"/>
            ${n > 1 ? `<text x="${c.x.toFixed(1)}" y="${(c.y + 3.5 / Math.sqrt(zoom)).toFixed(1)}" text-anchor="middle" class="gmap-cnt" style="font-size:${(10 / Math.sqrt(zoom)).toFixed(1)}px">${n}</text>` : ''}
          </g>`;
        }).join('')}
        ${vw.labels.map(([ad, la, lo]) => {
          const [x, y] = proj(lo, la);
          return `<g class="gmap-lbl"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.7 / Math.sqrt(zoom)).toFixed(1)}"/><text x="${(x + 4 / Math.sqrt(zoom)).toFixed(1)}" y="${(y + 3 / Math.sqrt(zoom)).toFixed(1)}" style="font-size:${(9.8 / Math.sqrt(zoom)).toFixed(1)}px">${esc(ad)}</text></g>`;
        }).join('')}
      </svg>`;

      // Yan panel içeriği: seçili küme/il varsa varlık listesi, yoksa bölge özeti
      const selTot = selCluster ? selCluster.reduce((a, x) => a + (x.deger || 0), 0) : 0;
      const sideHtml = selCluster ? `
        <div class="gmap-shd">
          <div style="min-width:0"><b>${esc(selTitle)} · ${selCluster.length} varlık</b>${selTot > 0 ? `<div class="mut" style="font-size:11px;font-weight:400">toplam ${tl(selTot)}</div>` : ''}</div>
          <button type="button" class="mini" id="gmBack" style="flex:0 0 auto">← Bölgeler</button>
        </div>
        <div class="gmap-slist">
          ${selCluster.slice().sort((a, b) => (b.deger || 0) - (a.deger || 0)).slice(0, 60).map((it, idx) => `
            <button type="button" class="gmap-sitem" data-sidx="${idx}">
              ${it.img ? `<img class="gmap-sthumb" src="${esc(it.img)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="gmap-sdot" style="background:${turR(it.tur || 'diger')}"></span>`}
              <div class="gmap-stxt">
                <b>${it.kod ? `<span class="gmap-skod">${esc(it.kod)}</span> ` : ''}${esc(it.ad)}</b>
                <small>${esc(it.konum || it.geo.label)} · ${esc(turA(it.tur || 'diger'))}${it.deger > 0 ? ' · ' + tl(it.deger) : ''}</small>
              </div>
            </button>`).join('')}
        </div>` : `
        <div class="gmap-shd">
          <b>${mode === 'ist' ? 'İstanbul ilçeleri' : 'İllere göre dağılım'} (${ilList.length})</b>
          <span class="mut sm">Tıkla: listele</span>
        </div>
        <div class="gmap-slist">
          ${ilList.slice(0, 30).map((il, idx) => `
            <button type="button" class="gmap-sitem" data-ilidx="${idx}">
              <div class="gmap-stxt">
                <b>${esc(il.ad)}</b>
                <small>${il.items.length} varlık / proje${il.deger > 0 ? ' · ' + tl(il.deger) : ''}${totVal > 0 && il.deger > 0 && yz0 ? ' (' + yz0(il.deger / totVal) + ')' : ''}</small>
              </div>
              <span class="mut">›</span>
            </button>`).join('')}
        </div>`;

      const sumBar = totVal > 0 && top3.length ? `<div class="gmap-sum">
        <span><b>${activeAll.length}</b> konum · toplam <b>${tl(totVal)}</b></span>
        <span class="mut">En yoğun: ${top3.map(x => `${esc(x.ad)} <b>${yz0 ? yz0(x.deger / totVal) : x.items.length}</b>`).join(' · ')}</span>
      </div>` : '';

      container.innerHTML = `
        ${sumBar}
        <div class="gmap-bar">
          <div class="seg gmap-mod">
            <button type="button" class="${mode === 'tr' ? 'on' : ''}" data-gm="tr">Türkiye (${activeTR.length})</button>
            ${istPins.length ? `<button type="button" class="${mode === 'ist' ? 'on' : ''}" data-gm="ist">İstanbul (${activeIST.length})</button>` : ''}
            ${ankPins.length >= 2 ? `<button type="button" class="${mode === 'ank' ? 'on' : ''}" data-gm="ank">Ankara (${activeANK.length})</button>` : ''}
            ${egePins.length >= 2 ? `<button type="button" class="${mode === 'ege' ? 'on' : ''}" data-gm="ege">İzmir & Ege (${activeEGE.length})</button>` : ''}
          </div>
          ${turlar.length > 1 ? `<div class="pfil gmap-tf" style="margin:0"><button type="button" class="${turFilter === 'tumu' ? 'on' : ''}" data-gt="tumu">Tümü</button>${turlar.map(t => `<button type="button" class="${turFilter === t ? 'on' : ''}" data-gt="${t}"><i class="dot" style="background:${turR(t)};margin-right:4px"></i>${esc(turA(t))}</button>`).join('')}</div>` : ''}
        </div>
        <div class="gmap-split">
          <div class="gmap-wrap">
            ${svg}
            <div class="gmap-zctl">
              <button type="button" id="gmZin" title="Yakınlaştır">+</button>
              <button type="button" id="gmZout" title="Uzaklaştır">−</button>
              ${zoom > 1 ? '<button type="button" id="gmZrst" title="Sıfırla">⟲</button>' : ''}
            </div>
            <div class="tip gmap-tip"></div>
          </div>
          <aside class="gmap-side">${sideHtml}</aside>
        </div>
        ${activeAbroad.length ? `<div class="gmap-abroad"><span class="mut sm"><b>Yurtdışı varlıklar (${activeAbroad.length}):</b></span> ${activeAbroad.map((p, i) => `<button type="button" class="mini gmap-ab" data-ab="${i}"><i class="dot" style="background:${turR(p.tur || 'diger')};margin-right:4px"></i>${esc(p.kod ? p.kod + ' · ' : '')}${esc(p.ad.slice(0, 34))} (${esc(p.geo.abroad)})${p.deger > 0 ? ' · ' + tl(p.deger) : ''}</button>`).join(' ')}</div>` : ''}
        <p class="sm mut" style="margin:8px 0 0">Fare tekerleği veya +/− ile yakınlaştırıp sürükleyerek gezebilirsiniz. Sayı içeren dairelere tıklayınca sağdaki listede tüm varlıklar açılır; tekli noktalar doğrudan fotoğraf ve stok kartını açar.${unmapped.length ? ` (${unmapped.length} kalemde konum belirtilmemiş)` : ''}</p>`;

      const tip = container.querySelector('.gmap-tip');
      const wrap = container.querySelector('.gmap-wrap');
      const svgEl = container.querySelector('.gmap-svg');
      // Fare tekerleği ile yakınlaştırma + yakınlaştırılmışken sürükle-kaydır (pan)
      let dragged = false;
      if (wrap && svgEl) {
        wrap.onwheel = e => {
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.25 : 0.8;
          const next = Math.max(1, Math.min(4, +(zoom * factor).toFixed(2)));
          if (next === zoom) return;
          if (next === 1) { panX = 0; panY = 0; }
          zoom = next;
          draw();
        };
        if (zoom > 1) {
          let sx = 0, sy = 0, ox = 0, oy = 0, down = false;
          svgEl.onpointerdown = e => {
            if (e.button !== 0) return;
            down = true; dragged = false; sx = e.clientX; sy = e.clientY; ox = panX; oy = panY;
            svgEl.setPointerCapture?.(e.pointerId);
          };
          svgEl.onpointermove = e => {
            if (!down) return;
            const dx = e.clientX - sx, dy = e.clientY - sy;
            if (Math.hypot(dx, dy) > 4) dragged = true;
            if (!dragged) return;
            const r = svgEl.getBoundingClientRect();
            panX = ox - dx * (vbW / Math.max(1, r.width));
            panY = oy - dy * (vbH / Math.max(1, r.height));
            clampPan(W, H);
            const nvx = (W - vbW) / 2 + panX, nvy = (H - vbH) / 2 + panY;
            svgEl.setAttribute('viewBox', `${nvx.toFixed(1)} ${nvy.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`);
          };
          svgEl.onpointerup = () => { down = false; };
          svgEl.onpointercancel = () => { down = false; };
        }
      }
      container.querySelectorAll('.gmap-cl').forEach(el => {
        const c = clusters[+el.dataset.cidx];
        el.onmouseenter = () => {
          if (c.items.length === 1) {
            const p = c.items[0];
            tip.innerHTML = `${p.kod ? `<span class="tag" style="font-size:11px;margin-right:4px">${esc(p.kod)}</span>` : ''}<b>${esc(p.ad)}</b><br><span class="mut">${esc(p.konum || p.geo.label)} · ${esc(turA(p.tur || 'diger'))}</span>${p.deger > 0 ? `<br>Değer: <b>${tl(p.deger)}</b>` : ''}${p.alt ? `<br>${esc(p.alt)}` : ''}<br><span class="mut">Ayrıntı için tıkla</span>`;
          } else {
            const top = c.items.slice().sort((a, b) => (b.deger || 0) - (a.deger || 0)).slice(0, 4);
            tip.innerHTML = `<b>${esc(c.items[0].geo.ilce || c.items[0].geo.il)} (${c.items.length} varlık)</b>${c.deger > 0 ? ` · <b>${tl(c.deger)}</b>` : ''}<br>${top.map(x => `<span class="mut">${x.kod ? x.kod + ' · ' : ''}${esc(x.ad.slice(0, 32))}</span>`).join('<br>')}${c.items.length > 4 ? `<br><span class="mut">+${c.items.length - 4} diğer · listelemek için tıkla</span>` : '<br><span class="mut">Listelemek için tıkla</span>'}`;
          }
          tip.style.opacity = 1;
        };
        el.onmousemove = e => {
          const r = wrap.getBoundingClientRect();
          let x = e.clientX - r.left + 12, y = e.clientY - r.top - 14;
          if (x + 250 > r.width) x = e.clientX - r.left - 250;
          if (y < 4) y = 8;
          tip.style.left = x + 'px';
          tip.style.top = y + 'px';
        };
        el.onmouseleave = () => { tip.style.opacity = 0; };
        el.onclick = () => {
          if (dragged) { dragged = false; return; }
          if (c.items.length === 1) { if (onClick) onClick(c.items[0]); }
          else { selCluster = c.items; selTitle = c.items[0].geo.ilce || c.items[0].geo.il || 'Seçili bölge'; draw(); }
        };
      });
      container.querySelectorAll('[data-ilidx]').forEach(b => {
        b.onclick = () => { const il = ilList[+b.dataset.ilidx]; if (il) { selCluster = il.items; selTitle = il.ad; draw(); } };
      });
      container.querySelectorAll('[data-sidx]').forEach(b => {
        b.onclick = () => {
          const sorted = selCluster.slice().sort((a, b) => (b.deger || 0) - (a.deger || 0));
          const it = sorted[+b.dataset.sidx];
          if (it && onClick) onClick(it);
        };
      });
      const bk = container.querySelector('#gmBack'); if (bk) bk.onclick = () => { selCluster = null; draw(); };
      const zi = container.querySelector('#gmZin'); if (zi) zi.onclick = () => { zoom = Math.min(4, +(zoom * 1.4).toFixed(2)); draw(); };
      const zo = container.querySelector('#gmZout'); if (zo) zo.onclick = () => { zoom = Math.max(1, +(zoom / 1.4).toFixed(2)); if (zoom === 1) { panX = 0; panY = 0; } draw(); };
      const zr = container.querySelector('#gmZrst'); if (zr) zr.onclick = () => { zoom = 1; panX = 0; panY = 0; draw(); };
      container.querySelectorAll('.gmap-ab').forEach(b => { b.onclick = () => { const p = activeAbroad[+b.dataset.ab]; if (p && onClick) onClick(p); }; });
      container.querySelectorAll('[data-gm]').forEach(b => { b.onclick = () => { mode = b.dataset.gm; zoom = 1; panX = 0; panY = 0; selCluster = null; draw(); }; });
      container.querySelectorAll('[data-gt]').forEach(b => { b.onclick = () => { turFilter = b.dataset.gt; selCluster = null; draw(); }; });
    };
    draw();
  }

  global.GYO_GEO = { geocode, renderMap };
})(window);
