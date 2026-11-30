export type Kim = 'omni1' | 'omni2' | 'sube' | 'gm'
export type Yon = 'risk' | 'hazir'

export type Soru69 = {
  kod: string
  blok: string
  soru: string
  agirlik: number
  kritik: boolean
  kim: Kim
  yon: Yon
}

export const KIM: Record<Kim, string> = {
  omni1: 'Omniversel · Risk 1',
  omni2: 'Omniversel · Risk 2',
  sube: 'Şube yetkilisi',
  gm: 'Genel müdürlük',
}

const H = (kod: string, soru: string, agirlik: number, kritik = false): Soru69 =>
  ({ kod, blok: 'Tehlike', soru, agirlik, kritik, kim: 'omni1', yon: 'risk' })
const F = (kod: string, soru: string, agirlik: number, kritik: boolean, kim: Kim): Soru69 =>
  ({ kod, blok: 'Kırılganlık', soru, agirlik, kritik, kim, yon: 'risk' })
const E = (kod: string, blok: string, soru: string, agirlik: number, kritik: boolean, kim: Kim): Soru69 =>
  ({ kod, blok, soru, agirlik, kritik, kim, yon: 'hazir' })

export const SORULAR_69: Soru69[] = [
  H('H1', 'Bu senaryo şubenin bulunduğu yerde ne sıklıkla gerçekleşir?', 3),
  H('H2', 'Gerçekleşirse fiziksel yıkıcılığı ne olur?', 5, true),
  H('H3', 'Etki alanı ne kadar geniştir?', 2),
  H('H4', 'Kesinti veya hasar ne kadar sürer?', 2),
  H('H5', 'Yangın, elektrik veya başka bir felaketi tetikler mi?', 3),
  H('H6', 'En yoğun işlem saatinde olma ihtimali nedir?', 1),
  H('H7', 'Ana faaliyet ne kadar hızlı durur?', 2),
  H('H8', 'Erken uyarı olmadan, ansızın gelme ihtimali nedir?', 1),

  F('F1', 'Çalışanların can güvenliği riski nedir?', 10, true, 'omni1'),
  F('F2', 'Müşterilerin zarar görme riski nedir?', 5, true, 'omni1'),
  F('F3', 'Engelli, yaşlı veya çocuk müşterinin tahliyesi ne kadar zordur?', 3, false, 'omni1'),
  F('F4', 'Gişe ve lobinin hasar görme riski nedir?', 3, false, 'omni1'),
  F('F5', 'Kasa ve sunucu odasının hasar riski nedir?', 5, true, 'omni1'),
  F('F6', 'İdari ofislerin kullanılamaz hale gelme riski nedir?', 2, false, 'omni1'),
  F('F7', 'Binanın yapısal bütünlüğünün bozulma riski nedir?', 10, true, 'omni1'),
  F('F8', 'Ana faaliyetin tamamen durmasının etkisi nedir?', 5, true, 'omni2'),
  F('F9', 'Olayın günlük finansal kaybı ne büyüklüktedir?', 3, false, 'omni2'),
  F('F10', 'Eğitim ve oryantasyon ne kadar aksar?', 1, false, 'omni2'),
  F('F11', 'Dijital projeler ne kadar sekteye uğrar?', 1, false, 'omni2'),
  F('F12', 'Ödeme ve kasa süreçleri ne kadar çalışamaz hale gelir?', 5, true, 'omni2'),
  F('F13', 'RTO hedefinden sapma riski nedir?', 3, false, 'omni2'),
  F('F14', 'Kritik verinin kaybolma riski nedir?', 4, true, 'omni2'),
  F('F15', 'Marka ve güven kaybı ne düzeydedir?', 3, false, 'omni2'),

  E('E1', 'Risk analizi', 'Güncel afet risk analizi var mı?', 2, false, 'gm'),
  E('E2', 'Risk analizi', 'Analiz konum ve bilimsel veriyle destekli mi?', 1, false, 'gm'),
  E('E3', 'Risk analizi', 'Risk yönetimi iş sürekliliği ile bağlı mı?', 2, false, 'gm'),
  E('E4', 'İş etki', 'İş etki analizi yapıldı mı?', 2, false, 'omni2'),
  E('E5', 'İş etki', 'Çıktılar ölçülebilir hedefe döndü mü?', 1, false, 'omni2'),
  E('E6', 'İş etki', 'Zarar azaltma bütçesi var mı?', 3, false, 'gm'),
  E('E7', 'İş etki', 'Acil harcama yetkisi veya afet kasası var mı?', 3, false, 'gm'),
  E('E8', 'Olay komuta', 'Olay komuta planı ve kriz masası var mı?', 5, true, 'gm'),
  E('E9', 'Olay komuta', 'Roller yazılı mı?', 2, false, 'gm'),
  E('E10', 'Olay komuta', 'Hiyerarşi merkez ile uyumlu mu?', 1, false, 'gm'),
  E('E11', 'Olay komuta', 'Komuta planı test edildi mi?', 3, false, 'gm'),
  E('E12', 'Prosedür', 'Acil durum prosedürleri şubede mevcut mu?', 3, false, 'sube'),
  E('E13', 'Prosedür', 'Personel prosedürleri biliyor mu?', 3, false, 'sube'),
  E('E14', 'Prosedür', 'Normale dönüş planı hazır mı?', 3, false, 'omni2'),
  E('E15', 'Prosedür', 'Prosedürler yasal standarda uygun mu?', 1, false, 'gm'),
  E('E16', 'İnsan kaynağı', 'Acil durum ekipleri tam mı?', 4, false, 'sube'),
  E('E17', 'İnsan kaynağı', 'Kritik personelin yedeği var mı?', 3, false, 'sube'),
  E('E18', 'İnsan kaynağı', 'Eğitimler düzenli mi?', 2, false, 'sube'),
  E('E19', 'İnsan kaynağı', 'Psikososyal destek planı var mı?', 3, false, 'sube'),
  E('E20', 'İnsan kaynağı', 'Yeni personele oryantasyon veriliyor mu?', 1, false, 'sube'),
  E('E21', 'Tatbikat', 'Fiziksel tatbikat yapıldı mı?', 4, false, 'omni2'),
  E('E22', 'Tatbikat', 'Masa başı tatbikat yapıldı mı?', 2, false, 'omni2'),
  E('E23', 'Tatbikat', 'Tatbikat sonrası eksikler kapatıldı mı?', 2, false, 'omni2'),
  E('E24', 'Fiziksel kaynak', 'Yangın ve ilk yardım ekipmanı tam mı?', 5, true, 'sube'),
  E('E25', 'Fiziksel kaynak', 'Jeneratör ve UPS test ediliyor mu?', 5, true, 'sube'),
  E('E26', 'Fiziksel kaynak', 'Acil aydınlatma ve anons çalışıyor mu?', 3, false, 'sube'),
  E('E27', 'Tedarik', 'Tedarikçilerle acil durum sözleşmesi var mı?', 3, false, 'omni2'),
  E('E28', 'Tedarik', 'Tedarikçi planları denetleniyor mu?', 2, false, 'omni2'),
  E('E29', 'Tedarik', 'Alternatif hizmet planı var mı?', 3, false, 'omni2'),
  E('E30', 'Bilgi sistemleri', 'Felaket kurtarma planı var mı?', 5, true, 'omni2'),
  E('E31', 'Bilgi sistemleri', 'Manuel çalışma planı var mı?', 3, false, 'omni2'),
  E('E32', 'Bilgi sistemleri', 'Yedekler fidye yazılımına karşı ayrı mı?', 5, true, 'omni2'),
  E('E33', 'İletişim', 'İletişim planı güncel mi?', 3, false, 'sube'),
  E('E34', 'İletişim', 'Kamu irtibat listesi var mı?', 4, false, 'sube'),
  E('E35', 'İletişim', 'Müşteri duyuru şablonları hazır mı?', 2, false, 'sube'),
  E('E36', 'İletişim', 'Sosyal medya kriz kuralı var mı?', 2, false, 'sube'),
  E('E37', 'Bina ve çevre', 'Binanın afet dayanım testi var mı?', 10, true, 'omni1'),
  E('E38', 'Bina ve çevre', 'Toplanma alanı tanımlı mı?', 3, false, 'sube'),
  E('E39', 'Bina ve çevre', 'Tahliye yolları kullanılabilir mi?', 3, false, 'sube'),
  E('E40', 'Bina ve çevre', 'Çevresel riskler değerlendirildi mi?', 2, false, 'omni1'),
  E('E41', 'İzleme', 'Yıllık risk raporu var mı?', 2, false, 'gm'),
  E('E42', 'İzleme', 'Ders çıkarma toplantısı yapılıyor mu?', 2, false, 'gm'),
  E('E43', 'İzleme', 'Eksikler takip ediliyor mu?', 2, false, 'gm'),
  E('E44', 'İzleme', 'Üst yönetim gözden geçiriyor mu?', 4, false, 'gm'),
  E('E45', 'İzleme', 'Yönetim kaynak ayırıyor mu?', 5, true, 'gm'),
  E('E46', 'İzleme', 'Politikalar güncelleniyor mu?', 3, false, 'gm'),
]

export const SENARYOLAR = ['Deprem', 'Yangın', 'Siber', 'Sel'] as const

export function puanOzeti(cevap: Record<string, number>) {
  let rw = 0, ra = 0, hw = 0, ha = 0, n = 0, kritikAcik = 0
  for (const s of SORULAR_69) {
    const v = cevap[s.kod]
    if (v === undefined) {
      if (s.kritik) kritikAcik += 1
      continue
    }
    n += 1
    if (s.yon === 'risk') { rw += s.agirlik; ra += s.agirlik * (v / 3) }
    else { hw += s.agirlik; ha += s.agirlik * (v / 3) }
    if (s.kritik && ((s.yon === 'risk' && v >= 2) || (s.yon === 'hazir' && v <= 1))) kritikAcik += 1
  }
  return {
    dolu: n,
    toplam: SORULAR_69.length,
    konum: rw ? Math.round((ra / rw) * 100) : null,
    hazirlik: hw ? Math.round((ha / hw) * 100) : null,
    kritikAcik,
  }
}
