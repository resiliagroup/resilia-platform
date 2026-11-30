export type Boyut = 'H' | 'F' | 'C' | 'HRO'
export type Kat = 'insan' | 'mekan' | 'proses' | 'cevre' | 'ekonomi'
export type Kim = 'omni1' | 'omni2' | 'sube' | 'gm'

export type DedisSoru = {
  kod: string
  blok: 'Tehlike' | 'Kırılganlık' | 'Kapasite' | 'HRO'
  boyut: Boyut
  kat: Kat
  kim: Kim
  soru: string
  agirlik: number
  kritik: boolean
}

export const KIM: Record<Kim, string> = {
  omni1: 'Omniversel · Risk 1',
  omni2: 'Omniversel · Risk 2',
  sube: 'Şube yetkilisi',
  gm: 'Genel müdürlük',
}

type Row = [string, DedisSoru['blok'], Boyut, Kat, Kim, string, number, boolean]

function row(r: Row): DedisSoru {
  const [kod, blok, boyut, kat, kim, soru, agirlik, kritik] = r
  return { kod, blok, boyut, kat, kim, soru, agirlik, kritik }
}

const RAW: Row[] = [
  ['T1', 'Tehlike', 'H', 'cevre', 'omni1', 'Şubenin deprem tehlike sınıfı ve tarihsel tekrarı nedir?', 5, true],
  ['T2', 'Tehlike', 'H', 'cevre', 'omni1', 'Sel, su baskını veya altyapı taşkını ne düzeydedir?', 4, false],
  ['T3', 'Tehlike', 'H', 'mekan', 'omni1', 'Şube veya komşu yapıda yangın ve patlama tehlikesi nedir?', 4, true],
  ['T4', 'Tehlike', 'H', 'proses', 'omni2', 'Siber saldırı, oltalama ve hizmet kesintisinin sektörel sıklığı nedir?', 5, true],
  ['T5', 'Tehlike', 'H', 'proses', 'omni2', 'Ödeme, EFT ve kart sistemlerinde kesinti tehlikesi nedir?', 5, true],
  ['T6', 'Tehlike', 'H', 'proses', 'omni2', 'Elektrik, telekom veya bulut kesintisinin tekerrürü nedir?', 4, false],
  ['T7', 'Tehlike', 'H', 'ekonomi', 'omni2', 'Dolandırıcılık ve operasyonel kayıp olaylarının sıklığı nedir?', 4, true],
  ['T8', 'Tehlike', 'H', 'ekonomi', 'gm', 'Düzenleyici müdahale veya zorunlu durdurma ihtimali nedir?', 3, false],
  ['T9', 'Tehlike', 'H', 'insan', 'omni1', 'Salgın nedeniyle personel ve müşteri kaybı ne düzeydedir?', 3, false],
  ['T10', 'Tehlike', 'H', 'insan', 'omni1', 'Güvenlik olayı, kalabalık veya toplumsal olay riski nedir?', 3, false],
  ['T11', 'Tehlike', 'H', 'cevre', 'omni1', 'Zemin, heyelan veya sıvılaşma tehlikesi nedir?', 3, false],
  ['T12', 'Tehlike', 'H', 'cevre', 'omni1', 'Yol, köprü veya iskele kapanınca şubeye erişim ne kadar kesilir?', 3, false],
  ['T13', 'Tehlike', 'H', 'ekonomi', 'omni2', 'Nakit lojistiğinin aksama tehlikesi nedir?', 4, false],
  ['T14', 'Tehlike', 'H', 'proses', 'omni2', 'ATM ve şube dışı kanalın birlikte durma tehlikesi nedir?', 3, false],
  ['T15', 'Tehlike', 'H', 'proses', 'omni2', 'Merkez veri veya çekirdek bankacılık kesintisi şubeyi ne kadar vurur?', 5, true],
  ['T16', 'Tehlike', 'H', 'cevre', 'omni1', 'Aşırı sıcak, fırtına veya yoğun yağış işletmeyi ne sıklıkla keser?', 2, false],
  ['T17', 'Tehlike', 'H', 'cevre', 'omni1', 'Yakında sanayi, akaryakıt veya tehlikeli tesis var mı ve etki ne olur?', 3, false],
  ['T18', 'Tehlike', 'H', 'insan', 'omni1', 'Tehlikenin en yoğun gişe saatinde gelme ihtimali nedir?', 2, false],
  ['T19', 'Tehlike', 'H', 'proses', 'omni2', 'Erken uyarı olmadan olayın ansızın gelme ihtimali nedir?', 3, false],
  ['T20', 'Tehlike', 'H', 'cevre', 'omni1', 'Deprem sonrası yangın, elektrik ve sistemin zincirleme çökme ihtimali nedir?', 4, true],

  ['S1', 'Kırılganlık', 'F', 'insan', 'omni1', 'Kritik görev tek kişiye mi bağlı?', 4, true],
  ['S2', 'Kırılganlık', 'F', 'insan', 'sube', 'Personelin afet ve tahliye pratiği ne kadar zayıf?', 3, false],
  ['S3', 'Kırılganlık', 'F', 'insan', 'omni1', 'Müşteri yoğunluğu tahliyeyi ne kadar zorlaştırır?', 4, true],
  ['S4', 'Kırılganlık', 'F', 'insan', 'sube', 'Engelli ve yaşlı müşteri için çıkış ne kadar yetersiz?', 3, false],
  ['S5', 'Kırılganlık', 'F', 'insan', 'sube', 'Yedek personel ve görev devri ne kadar yok?', 3, false],
  ['S6', 'Kırılganlık', 'F', 'mekan', 'omni1', 'Bina yaşı, zemin ve güçlendirme eksikliği ne kadar büyük?', 5, true],
  ['S7', 'Kırılganlık', 'F', 'mekan', 'omni1', 'Kasa, ATM ve sistem odası fiziksel olarak ne kadar açık?', 5, true],
  ['S8', 'Kırılganlık', 'F', 'mekan', 'omni1', 'Cam cephe, asma tavan veya tabela düşme riski ne kadar yüksek?', 3, false],
  ['S9', 'Kırılganlık', 'F', 'mekan', 'omni1', 'Tek çıkış, dar merdiven veya AVM ortak alana bağlılık ne kadar yüksek?', 4, true],
  ['S10', 'Kırılganlık', 'F', 'mekan', 'sube', 'Jeneratör ve UPS ne kadar yetersiz?', 4, true],
  ['S11', 'Kırılganlık', 'F', 'mekan', 'sube', 'Yangın tüpü, algılama ve acil aydınlatma ne kadar eksik?', 4, true],
  ['S12', 'Kırılganlık', 'F', 'proses', 'omni2', 'Yedek şube veya alternatif çalışma ne kadar yok?', 4, true],
  ['S13', 'Kırılganlık', 'F', 'proses', 'omni2', 'İnternet ve şebeke tek hatta mı bağlı?', 3, false],
  ['S14', 'Kırılganlık', 'F', 'proses', 'omni2', 'Uç sistemler eski ve yama geride mi?', 4, true],
  ['S15', 'Kırılganlık', 'F', 'proses', 'omni2', 'Şube verisinin yerelde kalıp merkeze gitmeme riski nedir?', 4, true],
  ['S16', 'Kırılganlık', 'F', 'ekonomi', 'gm', 'İş kesintisi ve siber sigorta ne kadar dar?', 3, false],
  ['S17', 'Kırılganlık', 'F', 'ekonomi', 'gm', 'Kısa süreli nakit ve likidite tamponu ne kadar zayıf?', 4, true],
  ['S18', 'Kırılganlık', 'F', 'ekonomi', 'omni2', 'Bir günlük kesintinin itibar etkisi ne kadar büyük?', 3, false],
  ['S19', 'Kırılganlık', 'F', 'ekonomi', 'gm', 'Hizmet sözleşmelerindeki ceza yükü ne kadar yüksek?', 3, false],
  ['S20', 'Kırılganlık', 'F', 'proses', 'omni2', 'Nakliye, temizlik, güvenlik veya bakım tek firmaya mı bağlı?', 3, false],
  ['S21', 'Kırılganlık', 'F', 'insan', 'sube', 'Kalabalık günlerde gişe ve kuyruk ne kadar kontrolden çıkar?', 2, false],
  ['S22', 'Kırılganlık', 'F', 'cevre', 'omni1', 'Ada, site veya kapalı site erişimi yardımı ne kadar geciktirir?', 3, false],

  ['Y1', 'Kapasite', 'C', 'proses', 'gm', 'Şube için güncel risk kaydı var mı?', 3, false],
  ['Y2', 'Kapasite', 'C', 'proses', 'gm', 'İş sürekliliği planı şube senaryolarını kapsıyor mu?', 5, true],
  ['Y3', 'Kapasite', 'C', 'proses', 'omni2', 'Kritik süreçler ve tek nokta bağımlılıkları yazılı mı?', 4, true],
  ['Y4', 'Kapasite', 'C', 'ekonomi', 'gm', 'Şube için kabul edilebilir kesinti süresi tanımlı mı?', 4, false],
  ['Y5', 'Kapasite', 'C', 'proses', 'omni2', 'Siber olay planı şube personeline indirgenmiş mi?', 4, true],
  ['Y6', 'Kapasite', 'C', 'proses', 'omni2', 'Tedarikçi kesintisi için alternatif onaylı mı?', 3, false],
  ['Y7', 'Kapasite', 'C', 'proses', 'gm', 'ISO 22301 veya BDDK iş sürekliliği denetimi var mı?', 4, false],
  ['Y8', 'Kapasite', 'C', 'proses', 'gm', 'Kriz masası ve şube rolü yazılı mı?', 5, true],
  ['Y9', 'Kapasite', 'C', 'insan', 'gm', 'Olayda yetki devri test edildi mi?', 3, false],
  ['Y10', 'Kapasite', 'C', 'proses', 'gm', 'Plan son on iki ayda denendi mi?', 4, true],
  ['Y11', 'Kapasite', 'C', 'insan', 'sube', 'Acil durum ekibi isimleri dolapta ve telefonda mı?', 4, true],
  ['Y12', 'Kapasite', 'C', 'insan', 'sube', 'Personel tahliye yolunu biliyor mu?', 4, true],
  ['Y13', 'Kapasite', 'C', 'mekan', 'sube', 'Toplanma alanı belirli mi?', 3, false],
  ['Y14', 'Kapasite', 'C', 'mekan', 'sube', 'Yangın tüpü ve ilk yardım dolabı dolu mu?', 5, true],
  ['Y15', 'Kapasite', 'C', 'mekan', 'sube', 'Jeneratör veya UPS son çeyrekte test edildi mi?', 5, true],
  ['Y16', 'Kapasite', 'C', 'mekan', 'sube', 'Acil aydınlatma ve anons çalışıyor mu?', 3, false],
  ['Y17', 'Kapasite', 'C', 'mekan', 'omni1', 'Kasa ve ATM için ayrı fiziksel koruma var mı?', 4, true],
  ['Y18', 'Kapasite', 'C', 'mekan', 'omni1', 'Bina için güncel deprem veya güçlendirme belgesi var mı?', 5, true],
  ['Y19', 'Kapasite', 'C', 'cevre', 'omni1', 'Sel kotu ve tahliye yönü şube planında mı?', 3, false],
  ['Y20', 'Kapasite', 'C', 'proses', 'omni2', 'Yakın şubeye müşteri devri konuşulmuş mu?', 4, false],
  ['Y21', 'Kapasite', 'C', 'proses', 'omni2', 'İnternet yedeği veya mobil hat var mı?', 3, false],
  ['Y22', 'Kapasite', 'C', 'proses', 'omni2', 'Çekirdek sistem düşünce gişede sınırlı işlem yapılabiliyor mu?', 5, true],
  ['Y23', 'Kapasite', 'C', 'proses', 'omni2', 'Fidye yazılımına karşı yedek ayrı mı?', 5, true],
  ['Y24', 'Kapasite', 'C', 'proses', 'omni2', 'Ayrıcalıklı erişimler kayıt altında mı?', 4, true],
  ['Y25', 'Kapasite', 'C', 'insan', 'sube', 'Yeni personele ilk hafta afet anlatımı var mı?', 2, false],
  ['Y26', 'Kapasite', 'C', 'insan', 'sube', 'Yılda en az bir tahliye tatbikatı yapıldı mı?', 4, true],
  ['Y27', 'Kapasite', 'C', 'insan', 'omni2', 'Masa başı senaryo son yılda oynandı mı?', 3, false],
  ['Y28', 'Kapasite', 'C', 'insan', 'sube', 'Tatbikat eksikleri kapatıldı mı?', 3, false],
  ['Y29', 'Kapasite', 'C', 'insan', 'gm', 'Psikososyal destek hattı personeline açık mı?', 2, false],
  ['Y30', 'Kapasite', 'C', 'insan', 'sube', 'Aile iletişim kartı var mı?', 2, false],
  ['Y31', 'Kapasite', 'C', 'ekonomi', 'gm', 'Acil harcama yetkisi tanımlı mı?', 3, false],
  ['Y32', 'Kapasite', 'C', 'ekonomi', 'gm', 'Nakit ikmal önceliği bu şube tipi için yazılı mı?', 4, false],
  ['Y33', 'Kapasite', 'C', 'ekonomi', 'gm', 'İş kesintisi sigortası şube hasarını kapsıyor mu?', 3, false],
  ['Y34', 'Kapasite', 'C', 'proses', 'omni2', 'Güvenlik firmasının yedek vardiyası var mı?', 2, false],
  ['Y35', 'Kapasite', 'C', 'proses', 'omni2', 'Temizlik ve tesisat için yedek firma var mı?', 2, false],
  ['Y36', 'Kapasite', 'C', 'ekonomi', 'sube', 'Müşteri duyuru metni hazır mı?', 3, false],
  ['Y37', 'Kapasite', 'C', 'ekonomi', 'sube', 'Belediye, itfaiye ve polis numaraları güncel mi?', 3, false],
  ['Y38', 'Kapasite', 'C', 'ekonomi', 'gm', 'Sosyal medya ve çağrı merkezi aynı cümleyi mi kullanır?', 3, false],
  ['Y39', 'Kapasite', 'C', 'proses', 'gm', 'Olay kaydı aynı gün merkeze düşer mi?', 3, false],
  ['Y40', 'Kapasite', 'C', 'proses', 'gm', 'Üst yönetim şube olayını gündeme alır mı?', 4, false],
  ['Y41', 'Kapasite', 'C', 'mekan', 'sube', 'Kaçış levhaları görünür mü?', 3, false],
  ['Y42', 'Kapasite', 'C', 'mekan', 'sube', 'Engelli çıkışı işaretli mi?', 3, false],
  ['Y43', 'Kapasite', 'C', 'mekan', 'omni1', 'AVM veya site yönetimi ile ortak tahliye yazılmış mı?', 3, false],
  ['Y44', 'Kapasite', 'C', 'cevre', 'omni1', 'Fay, sel ve hastane mesafesi şube kartında mı?', 3, false],
  ['Y45', 'Kapasite', 'C', 'proses', 'omni2', 'Kart basımı ve pos yedeği düşünülmüş mü?', 3, false],
  ['Y46', 'Kapasite', 'C', 'proses', 'omni2', 'Şube kapalıyken dijital kanal müşteriyi karşılıyor mu?', 4, false],
  ['Y47', 'Kapasite', 'C', 'insan', 'sube', 'Kasa sayımı iki kişiyle mi yapılır?', 4, true],
  ['Y48', 'Kapasite', 'C', 'insan', 'sube', 'Şüpheli işlem durdurma yetkisi gişede net mi?', 4, true],
  ['Y49', 'Kapasite', 'C', 'proses', 'omni2', 'Oltalama tatbikatı son yılda yapıldı mı?', 3, false],
  ['Y50', 'Kapasite', 'C', 'proses', 'omni2', 'USB ve kişisel e-posta şube kuralı uygulanıyor mu?', 3, false],
  ['Y51', 'Kapasite', 'C', 'mekan', 'sube', 'Kapı, kamera ve alarm gece test ediliyor mu?', 4, false],
  ['Y52', 'Kapasite', 'C', 'mekan', 'omni1', 'Komşu işyeri yangını için ortak önlem var mı?', 2, false],
  ['Y53', 'Kapasite', 'C', 'ekonomi', 'gm', 'Kesinti maliyeti şube kârlılığı ile kıyaslandı mı?', 2, false],
  ['Y54', 'Kapasite', 'C', 'proses', 'gm', 'Ders çıkarma notu bir sonraki plana giriyor mu?', 3, false],
  ['Y55', 'Kapasite', 'C', 'proses', 'gm', 'Eksik işler 90 gün içinde kapanıyor mu?', 3, false],
  ['Y56', 'Kapasite', 'C', 'proses', 'gm', 'Politika yılda bir güncelleniyor mu?', 3, false],
  ['Y57', 'Kapasite', 'C', 'insan', 'gm', 'Bölge müdürü şube planını imzalıyor mu?', 3, false],
  ['Y58', 'Kapasite', 'C', 'proses', 'omni2', 'Manuel fiş ve sınırlı hizmet listesi basılı mı?', 4, false],
  ['Y59', 'Kapasite', 'C', 'ekonomi', 'gm', 'Müşteri şikayetinde süre taahhüdü var mı?', 2, false],
  ['Y60', 'Kapasite', 'C', 'cevre', 'omni1', 'İklim ve su basman notu yıllık gözden geçiyor mu?', 2, false],
  ['Y61', 'Kapasite', 'C', 'mekan', 'sube', 'İlk yardım eğitimi alan personel var mı?', 3, false],
  ['Y62', 'Kapasite', 'C', 'proses', 'omni2', 'Ayrıcalıklı hesaplar ayrıldıktan sonra kapatılıyor mu?', 3, false],
  ['Y63', 'Kapasite', 'C', 'ekonomi', 'gm', 'BDDK bildirim eşiği şube müdüründe yazılı mı?', 4, false],
  ['Y64', 'Kapasite', 'C', 'insan', 'sube', 'Kalabalıkta içerideki kişi sayısı takip ediliyor mu?', 2, false],
  ['Y65', 'Kapasite', 'C', 'proses', 'omni2', 'Şube kapandıktan sonra açılış kontrol listesi var mı?', 4, false],
  ['Y66', 'Kapasite', 'C', 'ekonomi', 'gm', 'Yönetim bu şube tipi için kaynak ayırdı mı?', 4, true],

  ['HRO1', 'HRO', 'HRO', 'insan', 'omni2', 'Küçük aksamalar cezasız bildirilebiliyor mu?', 3, false],
  ['HRO2', 'HRO', 'HRO', 'proses', 'omni2', 'Anormal işlem tek cümleyle geçiştirilmiyor mu?', 3, false],
  ['HRO3', 'HRO', 'HRO', 'proses', 'sube', 'Kasa ve yüksek tutarlı işlem ikinci kişiye bakıyor mu?', 4, true],
  ['HRO4', 'HRO', 'HRO', 'insan', 'gm', 'Krizde uzman personele yetki devri yazılı mı?', 3, false],
  ['HRO5', 'HRO', 'HRO', 'proses', 'gm', 'İş sürekliliği yönetim kurulu gündemine giriyor mu?', 3, false],
  ['HRO6', 'HRO', 'HRO', 'insan', 'sube', 'Ramak kala defteri kullanılıyor mu?', 3, false],
  ['HRO7', 'HRO', 'HRO', 'insan', 'sube', 'Gişe, şüpheli talebi müdüre taşıyabiliyor mu?', 3, false],
  ['HRO8', 'HRO', 'HRO', 'proses', 'omni2', 'Olay sonrası kısa değerlendirme yapılıyor mu?', 3, false],
  ['HRO9', 'HRO', 'HRO', 'ekonomi', 'sube', 'Kasa farkı aynı gün konuşuluyor mu?', 4, false],
  ['HRO10', 'HRO', 'HRO', 'proses', 'gm', 'Tekrar eden şube arızası bölge raporuna çıkıyor mu?', 3, false],
  ['HRO11', 'HRO', 'HRO', 'insan', 'omni2', 'Tatbikatta bulunan açık bir sonraki aya planlanıyor mu?', 3, false],
  ['HRO12', 'HRO', 'HRO', 'ekonomi', 'gm', 'Müşteriye gecikme olduğu gibi söyleniyor mu?', 3, false],
]

export const DEDIS_SORULAR: DedisSoru[] = RAW.map(row)

export const DEDIS_ADET = DEDIS_SORULAR.length

export const SEC_RISK = [
  { etiket: 'Düşük', puan: 1 },
  { etiket: 'Orta', puan: 5 },
  { etiket: 'Yüksek', puan: 10 },
]
export const SEC_HAZIR = [
  { etiket: 'Yok', puan: 1 },
  { etiket: 'Kısmen', puan: 5 },
  { etiket: 'Tam', puan: 10 },
]

export type DedisKayit = {
  sube: string
  kod: string
  tip: string
  ilce: string
  senaryo: string
  calisan: string
  puanlar: Record<string, number>
  destek: Record<string, string>
  tarih: string
}

export const DESTEK_ALAN = [
  { kod: 'D1', soru: 'Yedek şube mesafesi' },
  { kod: 'D2', soru: 'Jeneratör veya UPS süresi' },
  { kod: 'D3', soru: 'Nakitsiz güne kaç saat dayanır' },
  { kod: 'D4', soru: 'Alternatif çalışma' },
  { kod: 'D5', soru: 'Kriz masası telefonu' },
]

export function dedisHesap(puanlar: Record<string, number>) {
  let h = 0, hw = 0, f = 0, fw = 0, c = 0, cw = 0, n = 0
  for (const s of DEDIS_SORULAR) {
    const p = puanlar[s.kod]
    if (p === undefined) continue
    n += 1
    const ag = s.agirlik
    if (s.boyut === 'H') { h += p * ag; hw += ag }
    else if (s.boyut === 'F') { f += p * ag; fw += ag }
    else { c += p * ag; cw += ag }
  }
  const hN = hw ? h / hw / 10 : null
  const fN = fw ? f / fw / 10 : null
  const cN = cw ? c / cw / 10 : null
  const risk = hN === null && fN === null ? null : (hN ?? 0.5) * 0.5 + (fN ?? 0.5) * 0.5
  const uri = risk === null || cN === null ? null : Math.round(Math.max(0, Math.min(100, (1 - risk) * 70 + cN * 30)))
  const dedis = uri === null ? null : Math.round(200 + uri * 10)
  return { n, uri, dedis, hN, fN, cN }
}

export function dedisBant(d: number) {
  if (d < 450) return { ad: 'Kritik', renk: '#B91C1C' }
  if (d < 650) return { ad: 'Zayıf', renk: '#C2410C' }
  if (d < 850) return { ad: 'Orta', renk: '#A16207' }
  if (d < 1050) return { ad: 'İyi', renk: '#15803D' }
  return { ad: 'Güçlü', renk: '#0E7A4B' }
}

export function katPuan(puanlar: Record<string, number>, kat: Kat) {
  const grup = DEDIS_SORULAR.filter(s => s.kat === kat && puanlar[s.kod] !== undefined)
  if (!grup.length) return null
  const toplam = grup.reduce((a, s) => {
    const p = puanlar[s.kod]
    const iyi = s.boyut === 'H' || s.boyut === 'F' ? (10 - p) / 10 : p / 10
    return a + iyi
  }, 0)
  return Math.round((toplam / grup.length) * 100)
}

export const KATLAR: { key: Kat; ad: string; aciklama: string }[] = [
  { key: 'insan', ad: 'İnsan', aciklama: 'Personel, müşteri, tahliye, yetki' },
  { key: 'mekan', ad: 'Mekan', aciklama: 'Bina, kasa, çıkış, yangın, enerji' },
  { key: 'proses', ad: 'Proses', aciklama: 'Ödeme, süreklilik, siber, yedek şube' },
  { key: 'cevre', ad: 'Çevre', aciklama: 'Deprem, sel, erişim, komşu tesis' },
  { key: 'ekonomi', ad: 'Ekonomi', aciklama: 'Nakit, sigorta, itibar, düzenleyici yük' },
]

export function zayifSorular(puanlar: Record<string, number>) {
  return DEDIS_SORULAR.filter(s => {
    const p = puanlar[s.kod]
    if (p === undefined) return false
    return s.boyut === 'H' || s.boyut === 'F' ? p >= 5 : p <= 5
  }).sort((a, b) => b.agirlik - a.agirlik)
}

export function aksiyonlar(puanlar: Record<string, number>) {
  return zayifSorular(puanlar).slice(0, 8).map(s => ({
    kod: s.kod,
    baslik: s.soru.replace(/\?$/, ''),
    sure: s.kritik ? '30 gün' : '90 gün',
    maliyet: s.boyut === 'H' ? 'Konum' : s.kritik ? 'Orta' : 'Düşük',
    mevzuat: s.kat === 'proses' ? 'BDDK İSP' : s.kat === 'mekan' ? 'Yangın yönetmeliği' : 'ISO 22301',
  }))
}
