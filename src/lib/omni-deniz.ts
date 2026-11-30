export type Tip = 'Cadde' | 'AVM' | 'Çarşı' | 'Kurumsal' | 'Özel' | 'OSB'

export type Sube = {
  kod: string
  ad: string
  ilce: string
  tip: Tip
  hazard: number
  fragility: number
  capacity: number
}

/** Public branch names and codes. Scores are pilot priors, not a field audit. */
export const SUBELER: Sube[] = [
  { kod: '3390', ad: 'Avrupa Kurumsal', ilce: 'Şişli', tip: 'Kurumsal', hazard: 0.71, fragility: 0.34, capacity: 0.84 },
  { kod: '5080', ad: 'Gayrettepe Ticari', ilce: 'Şişli', tip: 'Kurumsal', hazard: 0.70, fragility: 0.40, capacity: 0.76 },
  { kod: '4680', ad: 'Avrupa 1 Özel', ilce: 'Şişli', tip: 'Özel', hazard: 0.69, fragility: 0.32, capacity: 0.80 },
  { kod: '2100', ad: 'Maslak', ilce: 'Sarıyer', tip: 'Cadde', hazard: 0.73, fragility: 0.38, capacity: 0.74 },
  { kod: '9230', ad: 'Etiler', ilce: 'Beşiktaş', tip: 'Cadde', hazard: 0.64, fragility: 0.34, capacity: 0.73 },
  { kod: '9960', ad: 'Nişantaşı', ilce: 'Şişli', tip: 'Cadde', hazard: 0.66, fragility: 0.36, capacity: 0.71 },
  { kod: '1920', ad: 'Ataşehir', ilce: 'Ataşehir', tip: 'Cadde', hazard: 0.60, fragility: 0.41, capacity: 0.66 },
  { kod: '9050', ad: 'Elmadağ', ilce: 'Şişli', tip: 'Cadde', hazard: 0.67, fragility: 0.42, capacity: 0.62 },
  { kod: '1005', ad: 'İdealtepe', ilce: 'Maltepe', tip: 'Cadde', hazard: 0.63, fragility: 0.44, capacity: 0.60 },
  { kod: '9750', ad: 'Beyoğlu', ilce: 'Beyoğlu', tip: 'Cadde', hazard: 0.70, fragility: 0.48, capacity: 0.58 },
  { kod: '9520', ad: 'Ümraniye', ilce: 'Ümraniye', tip: 'Cadde', hazard: 0.62, fragility: 0.46, capacity: 0.57 },
  { kod: '4840', ad: 'Tuzla OSB', ilce: 'Tuzla', tip: 'OSB', hazard: 0.69, fragility: 0.64, capacity: 0.55 },
  { kod: '2760', ad: 'Perpa', ilce: 'Şişli', tip: 'AVM', hazard: 0.72, fragility: 0.68, capacity: 0.52 },
  { kod: '5610', ad: 'Pendik Çarşı', ilce: 'Pendik', tip: 'Çarşı', hazard: 0.66, fragility: 0.58, capacity: 0.47 },
  { kod: '1690', ad: 'Avcılar Çarşı', ilce: 'Avcılar', tip: 'Çarşı', hazard: 0.74, fragility: 0.61, capacity: 0.44 },
  { kod: '3460', ad: 'Büyükada', ilce: 'Adalar', tip: 'Çarşı', hazard: 0.58, fragility: 0.80, capacity: 0.41 },
]

export const TIPLER: Tip[] = ['Cadde', 'AVM', 'Çarşı', 'Kurumsal', 'Özel', 'OSB']

export function hazirlik(s: Sube) {
  return Math.round(s.capacity * 100)
}

export function konum(s: Sube) {
  return Math.round((0.55 * s.hazard + 0.45 * s.fragility) * 100)
}

export function bant(puan: number) {
  if (puan >= 80) return 'Güçlü'
  if (puan >= 70) return 'İyi'
  if (puan >= 55) return 'Orta'
  if (puan >= 45) return 'Zayıf'
  return 'Kritik'
}

export const BANT_RENK: Record<string, string> = {
  Güçlü: '#0E7A4B',
  İyi: '#1D7A46',
  Orta: '#A16207',
  Zayıf: '#C2410C',
  Kritik: '#B91C1C',
}

export const KATMANLAR = [
  'Tehlike', 'Kırılganlık', 'Acil durum', 'İnsan', 'Mekan',
  'Çevre', 'Proses', 'Ekonomi', 'Yönetişim', 'Hukuk',
  'Dijital', 'İtibar', 'Zaman', 'Öğrenme', 'Etik',
]

const TIP_KATMAN: Record<Tip, number[]> = {
  Cadde:     [0.58, 0.60, 0.62, 0.64, 0.55, 0.60, 0.63, 0.66, 0.64, 0.70, 0.68, 0.66, 0.60, 0.58, 0.62],
  AVM:       [0.48, 0.42, 0.50, 0.55, 0.40, 0.52, 0.48, 0.58, 0.50, 0.60, 0.55, 0.52, 0.46, 0.44, 0.50],
  Çarşı:     [0.46, 0.40, 0.42, 0.50, 0.36, 0.48, 0.40, 0.44, 0.38, 0.48, 0.42, 0.40, 0.36, 0.34, 0.46],
  Kurumsal:  [0.62, 0.70, 0.78, 0.74, 0.66, 0.64, 0.80, 0.76, 0.84, 0.82, 0.80, 0.72, 0.74, 0.70, 0.68],
  Özel:      [0.64, 0.72, 0.74, 0.78, 0.70, 0.66, 0.76, 0.74, 0.80, 0.78, 0.76, 0.84, 0.70, 0.66, 0.74],
  OSB:       [0.44, 0.46, 0.58, 0.60, 0.50, 0.36, 0.62, 0.55, 0.58, 0.64, 0.52, 0.48, 0.50, 0.46, 0.52],
}

export function katmanSkor(s: Sube) {
  const base = TIP_KATMAN[s.tip]
  const nudge = (s.capacity - 0.6) * 0.35
  return base.map(v => Math.round(Math.min(0.92, Math.max(0.22, v + nudge)) * 100))
}

export const BLOKLAR = [
  { ad: 'Tehlike', adet: 8, standart: 'FEMA HMA · ISO 31000', not: 'Olasılık, şiddet, süre, tetik, hız' },
  { ad: 'Kırılganlık', adet: 15, standart: 'FEMA P-58', not: 'Can, kasa, gişe, yapı, RTO, RPO' },
  { ad: 'Risk analizi', adet: 3, standart: 'ISO 31000', not: 'Güncel analiz, CBS, BCM bağı' },
  { ad: 'İş etki', adet: 4, standart: 'ISO 22301 · 8.2', not: 'BIA, KPI, afet kasası' },
  { ad: 'Olay komuta', adet: 4, standart: 'NIMS / ICS', not: 'Kriz masası, roller, test' },
  { ad: 'Prosedür', adet: 4, standart: 'ISO 22301 · 8.4', not: 'SOP, normale dönüş' },
  { ad: 'İnsan kaynağı', adet: 5, standart: 'ISO 45001', not: 'Ekip, yedek, psikososyal' },
  { ad: 'Tatbikat', adet: 3, standart: 'FEMA HSEEP', not: 'Saha, masa başı, kapanış' },
  { ad: 'Fiziksel kaynak', adet: 3, standart: 'NFPA · BDDK İSP', not: 'Yangın, UPS, anons' },
  { ad: 'Tedarik', adet: 3, standart: 'ISO 28000', not: 'Sözleşme, denetim, alternatif' },
  { ad: 'Bilgi sistemleri', adet: 3, standart: 'ISO 27001 · NIST', not: 'DRP, offline, fidye yazılımı' },
  { ad: 'İletişim', adet: 4, standart: 'ISO 22316', not: 'Kamu, müşteri, sosyal medya' },
  { ad: 'Bina ve çevre', adet: 4, standart: 'FEMA P-154', not: 'Dayanım testi, tahliye' },
  { ad: 'İzleme', adet: 6, standart: 'ISO 22301 · 9–10', not: 'Rapor, ders, yönetim kaynağı' },
]

export const KRITIK = [
  'Can güvenliği ve tahliye',
  'Yapısal bütünlük',
  'Kasa ve sunucu odası',
  'Olay komuta planı',
  'Yangın ve ilk yardım',
  'Jeneratör ve UPS testi',
  'Felaket kurtarma planı',
  'Fidye yazılımına karşı yedek',
]

export const EKIP = [
  { rol: 'Omniversel', kisi: 'Risk uzmanı 1', is: 'Tehlike, kırılganlık ve bina. Sahada puanlar.' },
  { rol: 'Omniversel', kisi: 'Risk uzmanı 2', is: 'Süreklilik, dijital, tedarik ve tatbikat.' },
  { rol: 'DenizBank', kisi: 'Şube yetkilisi', is: 'Ekip, ekipman, tahliye ve müşteri duyurusu.' },
  { rol: 'DenizBank', kisi: 'Genel müdürlük', is: 'Politika, kriz masası, bütçe ve yönetim kurulu.' },
]
