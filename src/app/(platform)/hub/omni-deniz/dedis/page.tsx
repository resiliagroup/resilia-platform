'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import { SUBELER } from '@/lib/omni-deniz'
import {
  DEDIS_SORULAR, DEDIS_ADET, DESTEK_ALAN, KIM, SEC_HAZIR, SEC_RISK,
  dedisHesap, type DedisKayit, type DedisSoru,
} from '@/lib/dedis'

const BLUE = '#00529B'
const INK = '#0B1F33'
const LINE = '#E4E8EE'
const ADIM = ['Şube', 'Tehlike', 'Kırılganlık', 'Kapasite', 'HRO', 'Destek']

export default function DedisForm() {
  const router = useRouter()
  const [adim, setAdim] = useState(0)
  const [kod, setKod] = useState(SUBELER[0].kod)
  const [senaryo, setSenaryo] = useState('Deprem')
  const [calisan, setCalisan] = useState('')
  const [puanlar, setPuanlar] = useState<Record<string, number>>({})
  const [destek, setDestek] = useState<Record<string, string>>({})

  useEffect(() => {
    const raw = localStorage.getItem('dedis-taslak')
    if (!raw) return
    const k = JSON.parse(raw) as DedisKayit
    if (k.kod) setKod(k.kod)
    if (k.senaryo) setSenaryo(k.senaryo)
    if (k.calisan) setCalisan(k.calisan)
    setPuanlar(k.puanlar || {})
    setDestek(k.destek || {})
  }, [])

  const sube = SUBELER.find(s => s.kod === kod) ?? SUBELER[0]
  const blok = adim === 1 ? 'Tehlike' : adim === 2 ? 'Kırılganlık' : adim === 3 ? 'Kapasite' : adim === 4 ? 'HRO' : null
  const sorular = blok ? DEDIS_SORULAR.filter(s => s.blok === blok) : []
  const ozet = dedisHesap(puanlar)

  function kaydetTaslak(nextP = puanlar, nextD = destek) {
    const kayit: DedisKayit = {
      sube: sube.ad, kod: sube.kod, tip: sube.tip, ilce: sube.ilce,
      senaryo, calisan, puanlar: nextP, destek: nextD, tarih: new Date().toISOString(),
    }
    localStorage.setItem('dedis-taslak', JSON.stringify(kayit))
  }

  function puanVer(s: DedisSoru, puan: number) {
    const next = { ...puanlar, [s.kod]: puan }
    setPuanlar(next)
    kaydetTaslak(next, destek)
  }

  function bitir() {
    const kayit: DedisKayit = {
      sube: sube.ad, kod: sube.kod, tip: sube.tip, ilce: sube.ilce,
      senaryo, calisan, puanlar, destek, tarih: new Date().toISOString(),
    }
    localStorage.setItem('dedis-kayit', JSON.stringify(kayit))
    localStorage.setItem('dedis-taslak', JSON.stringify(kayit))
    router.push('/hub/omni-deniz/dedis/rapor')
  }

  return (
    <div style={{ background: '#F4F7FB', minHeight: '100vh', color: INK, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ background: BLUE, color: 'white', padding: '20px 22px' }}>
        <div style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.75 }}>DenizBank</div>
        <h1 style={{ margin: '4px 0 0', fontSize: 28 }}>DEDIS formu</h1>
        <p style={{ margin: '6px 0 0', fontSize: 13, opacity: 0.85 }}>{DEDIS_ADET} soru · envanter, tehlike, kırılganlık, kapasite, HRO, destek</p>
      </header>
      <div style={{ display: 'flex', gap: 0, overflow: 'auto', background: 'white', borderBottom: `1px solid ${LINE}` }}>
        {ADIM.map((a, i) => (
          <button key={a} onClick={() => setAdim(i)} style={{
            border: 'none', background: 'transparent', padding: '12px 16px', cursor: 'pointer',
            color: i === adim ? BLUE : '#5C6B7A', fontWeight: i === adim ? 700 : 500,
            borderBottom: i === adim ? `2px solid ${BLUE}` : '2px solid transparent', whiteSpace: 'nowrap',
          }}>{i + 1}. {a}</button>
        ))}
      </div>
      <div style={{ maxWidth: 820, margin: '0 auto', padding: 18 }}>
        <p style={{ fontSize: 13, color: '#3E4C59' }}>
          Dolu {ozet.n}/{DEDIS_ADET}
          {ozet.dedis !== null ? ` · DEDIS ${ozet.dedis}` : ''}
          . Boş soru skora girmez.
        </p>

        {adim === 0 && (
          <div style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 12, padding: 16, display: 'grid', gap: 12 }}>
            <label>Şube
              <select value={kod} onChange={e => setKod(e.target.value)} style={inp}>
                {SUBELER.map(s => <option key={s.kod} value={s.kod}>{s.kod} · {s.ad} · {s.tip}</option>)}
              </select>
            </label>
            <label>Senaryo
              <select value={senaryo} onChange={e => setSenaryo(e.target.value)} style={inp}>
                {['Deprem', 'Yangın', 'Siber', 'Sel', 'Nakit kesintisi'].map(s => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Çalışan sayısı
              <input value={calisan} onChange={e => setCalisan(e.target.value)} style={inp} />
            </label>
            <button onClick={() => { kaydetTaslak(); setAdim(1) }} style={btn}>Tehlike sorularına geç</button>
          </div>
        )}

        {sorular.length > 0 && sorular.map(s => {
          const secenek = s.boyut === 'H' || s.boyut === 'F' ? SEC_RISK : SEC_HAZIR
          return (
            <article key={s.kod} style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 12, padding: '12px 14px', marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12, color: '#5C6B7A' }}>
                <span>{s.kod}{s.kritik ? ' · kritik' : ''}</span>
                <span>{KIM[s.kim]}</span>
              </div>
              <p style={{ margin: '6px 0 10px', fontSize: 14 }}>{s.soru}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {secenek.map(o => (
                  <button key={o.puan} onClick={() => puanVer(s, o.puan)} style={{
                    border: `1px solid ${puanlar[s.kod] === o.puan ? BLUE : LINE}`,
                    background: puanlar[s.kod] === o.puan ? '#E8F1FA' : 'white',
                    borderRadius: 8, padding: '7px 10px', cursor: 'pointer', fontSize: 13,
                  }}>{o.etiket}</button>
                ))}
              </div>
            </article>
          )
        })}

        {adim === 5 && (
          <div style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 12, padding: 16, display: 'grid', gap: 12 }}>
            {DESTEK_ALAN.map(d => (
              <label key={d.kod}>{d.soru}
                <input value={destek[d.kod] || ''} onChange={e => setDestek({ ...destek, [d.kod]: e.target.value })} style={inp} />
              </label>
            ))}
            <button onClick={bitir} style={btn}>DEDIS raporunu aç</button>
          </div>
        )}

        {adim > 0 && adim < 5 && (
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={() => setAdim(adim - 1)} style={btnSol}>Geri</button>
            <button onClick={() => setAdim(adim + 1)} style={btn}>İleri</button>
          </div>
        )}
      </div>
    </div>
  )
}

const inp: CSSProperties = { display: 'block', width: '100%', marginTop: 4, padding: '8px 10px', border: `1px solid ${LINE}`, borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }
const btn: CSSProperties = { background: BLUE, color: 'white', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }
const btnSol: CSSProperties = { background: 'white', border: `1px solid ${LINE}`, borderRadius: 8, padding: '10px 16px', cursor: 'pointer' }
