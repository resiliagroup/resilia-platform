'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import {
  DEDIS_ADET, KATLAR, DESTEK_ALAN, aksiyonlar, dedisBant, dedisHesap, katPuan, zayifSorular,
  type DedisKayit,
} from '@/lib/dedis'

const BLUE = '#00529B'
const INK = '#0B1F33'

export default function DedisRapor() {
  const [kayit, setKayit] = useState<DedisKayit | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('dedis-kayit') || localStorage.getItem('dedis-taslak')
    if (raw) setKayit(JSON.parse(raw))
  }, [])

  if (!kayit) {
    return (
      <div style={{ padding: 32, fontFamily: 'Inter, sans-serif' }}>
        Kayıt yok. <Link href="/hub/omni-deniz/dedis">Forma dön</Link>
      </div>
    )
  }

  const hesap = dedisHesap(kayit.puanlar)
  const bant = hesap.dedis === null ? null : dedisBant(hesap.dedis)
  const boyut = KATLAR.map(k => ({ ...k, puan: katPuan(kayit.puanlar, k.key) }))
  const zayif = zayifSorular(kayit.puanlar)
  const aksiyon = aksiyonlar(kayit.puanlar)
  const tarih = new Date(kayit.tarih).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })

  return (
    <div style={{ background: '#94A3B8', minHeight: '100vh', fontFamily: 'Inter, sans-serif', color: INK }}>
      <style>{`
        @page { size: A4; margin: 12mm; }
        @media print { .no-print { display: none !important; } .sayfa { box-shadow: none !important; margin: 0 !important; page-break-after: always; } }
      `}</style>
      <div className="no-print" style={{ background: INK, color: 'white', padding: '10px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <span>DEDIS · 6 sayfa</span>
        <button onClick={() => window.print()} style={{ background: BLUE, color: 'white', border: 'none', borderRadius: 6, padding: '8px 14px', cursor: 'pointer' }}>PDF olarak kaydet</button>
      </div>

      <Sayfa koyu>
        <div style={{ color: 'white', letterSpacing: '0.16em', fontSize: 12 }}>DENİZBANK DAYANIKLILIK İNDEKSİ</div>
        <div style={{ fontSize: 64, fontWeight: 800, color: 'white', marginTop: 28 }}>{hesap.dedis ?? '—'}</div>
        <div style={{ color: 'rgba(255,255,255,.7)' }}>/ 1200</div>
        {bant && <div style={{ marginTop: 16, display: 'inline-block', background: bant.renk, color: 'white', padding: '6px 16px', borderRadius: 99 }}>{bant.ad}</div>}
        <h1 style={{ color: 'white', fontSize: 32, marginTop: 28 }}>{kayit.sube}</h1>
        <p style={{ color: 'rgba(255,255,255,.8)' }}>{kayit.kod} · {kayit.tip} · {kayit.ilce} · {kayit.senaryo}</p>
        <p style={{ color: 'rgba(255,255,255,.6)', marginTop: 24 }}>{tarih} · {hesap.n}/{DEDIS_ADET} soru yanıtlandı</p>
      </Sayfa>

      <Sayfa>
        <Band baslik="Yönetici özeti" no="2 / 6" />
        <p>Bu rapor bir sanayi tesisi formu değildir. Şube, kasa, ödeme, müşteri tahliyesi ve iş sürekliliği üzerinden okunur. Yüksek DEDIS daha dayanıklı şube demektir. Konum tehlikesi hazırlıkla ayrıca durur.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 16 }}>
          <Kutu ad="DEDIS" deger={hesap.dedis ?? '—'} />
          <Kutu ad="Tehlike" deger={hesap.hN === null ? '—' : Math.round(hesap.hN * 100)} />
          <Kutu ad="Hazırlık" deger={hesap.cN === null ? '—' : Math.round(hesap.cN * 100)} />
        </div>
        <h2 style={{ fontSize: 16, marginTop: 22 }}>Destek kapasitesi</h2>
        {DESTEK_ALAN.map(d => (
          <p key={d.kod} style={{ margin: '6px 0' }}><b>{d.soru}:</b> {kayit.destek[d.kod] || '—'}</p>
        ))}
      </Sayfa>

      <Sayfa>
        <Band baslik="Beş boyut" no="3 / 6" />
        {boyut.map(b => (
          <div key={b.key} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <b>{b.ad}</b><span>{b.puan ?? '—'}</span>
            </div>
            <div style={{ height: 8, background: '#E8EEF5', borderRadius: 99 }}>
              <div style={{ width: `${b.puan ?? 0}%`, height: '100%', background: BLUE, borderRadius: 99 }} />
            </div>
            <div style={{ fontSize: 12, color: '#5C6B7A' }}>{b.aciklama}</div>
          </div>
        ))}
        <p style={{ fontSize: 13 }}>Dışa açılan çubuk iyidir. İnsan, mekan ve proses şubenin kendi işidir. Çevre, büyük ölçüde konumdur.</p>
      </Sayfa>

      <Sayfa>
        <Band baslik="Zayıf sorular" no="4 / 6" />
        {zayif.slice(0, 10).map(s => (
          <p key={s.kod} style={{ borderTop: '1px solid #E4E8EE', padding: '8px 0', margin: 0 }}>
            <b>{s.kod}</b> {s.soru}
          </p>
        ))}
        {zayif.length === 0 && <p>İşaretlenmiş zayıf soru yok. Ya form boş, ya da yanıtlar orta eşiğin altında değil.</p>}
      </Sayfa>

      <Sayfa>
        <Band baslik="Aksiyon" no="5 / 6" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>{['Kod', 'İş', 'Süre', 'Dayanak'].map(h => <th key={h} style={{ textAlign: 'left', borderBottom: '1px solid #E4E8EE', padding: 6 }}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {aksiyon.map(a => (
              <tr key={a.kod}>
                <td style={{ padding: 6 }}>{a.kod}</td>
                <td style={{ padding: 6 }}>{a.baslik}</td>
                <td style={{ padding: 6 }}>{a.sure}</td>
                <td style={{ padding: 6 }}>{a.mevzuat}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {aksiyon.length === 0 && <p>Aksiyon çıkmadı.</p>}
      </Sayfa>

      <Sayfa>
        <Band baslik="Dayanak" no="6 / 6" />
        <p><b>{kayit.sube}</b> için bu sayfa bir sertifika değil, pilot değerlendirme notudur.</p>
        <ul>
          <li>BDDK iş sürekliliği beklentisi</li>
          <li>ISO 22301 iş sürekliliği</li>
          <li>ISO 27001 ve NIST siber</li>
          <li>ISO 31000 risk</li>
          <li>Yangın yönetmeliği ve tahliye</li>
        </ul>
        <p>Geçerlilik notu: {tarih} tarihinden itibaren bir yıl. Yenileme, aynı 120 sorunun şube yürüyüşüdür.</p>
        <p style={{ marginTop: 24 }}>Omniversel iki risk uzmanı puanlar. Şube yetkilisi ekipmanı ve tahliyeyi girer. Genel müdürlük politika ve kaynağı girer.</p>
      </Sayfa>
    </div>
  )
}

function Sayfa({ children, koyu }: { children: ReactNode; koyu?: boolean }) {
  return (
    <section className="sayfa" style={{
      width: '210mm', minHeight: '297mm', margin: '16px auto', padding: 28, boxSizing: 'border-box',
      background: koyu ? BLUE : 'white', boxShadow: '0 8px 28px rgba(0,0,0,.16)',
    }}>{children}</section>
  )
}

function Band({ baslik, no }: { baslik: string; no: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `2px solid ${BLUE}`, marginBottom: 16, paddingBottom: 8 }}>
      <b>{baslik}</b><span>{no}</span>
    </div>
  )
}

function Kutu({ ad, deger }: { ad: string; deger: string | number }) {
  return (
    <div style={{ border: '1px solid #E4E8EE', borderRadius: 10, padding: 12 }}>
      <div style={{ fontSize: 12, color: '#5C6B7A' }}>{ad}</div>
      <div style={{ fontSize: 28, fontWeight: 750 }}>{deger}</div>
    </div>
  )
}
