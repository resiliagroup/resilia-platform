'use client'

import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { SUBELER } from '@/lib/omni-deniz'
import { KIM, SENARYOLAR, SORULAR_69, puanOzeti, type Kim } from '@/lib/omni-deniz-sorular'

const BLUE = '#00529B'
const INK = '#0B1F33'
const LINE = '#E4E8EE'
const RISK = ['Düşük', 'Sınırlı', 'Yüksek', 'Kritik']
const HAZIR = ['Yok', 'Kısmen', 'Var', 'Testli']

function anahtar(kod: string, senaryo: string) {
  return `omni-deniz:${kod}:${senaryo}`
}

export default function OmniDenizForm() {
  const [kod, setKod] = useState(SUBELER[0].kod)
  const [senaryo, setSenaryo] = useState<(typeof SENARYOLAR)[number]>('Deprem')
  const [kim, setKim] = useState<Kim | 'hepsi'>('hepsi')
  const [cevap, setCevap] = useState<Record<string, number>>({})

  useEffect(() => {
    const raw = localStorage.getItem(anahtar(kod, senaryo))
    setCevap(raw ? JSON.parse(raw) : {})
  }, [kod, senaryo])

  function isle(soruKod: string, deger: number) {
    setCevap(onceki => {
      const next = { ...onceki, [soruKod]: deger }
      localStorage.setItem(anahtar(kod, senaryo), JSON.stringify(next))
      const ozet = puanOzeti(next)
      if (ozet.hazirlik !== null || ozet.konum !== null) {
        const lig = JSON.parse(localStorage.getItem('omni-deniz-lig') || '{}')
        lig[kod] = { hazirlik: ozet.hazirlik, konum: ozet.konum, dolu: ozet.dolu, senaryo }
        localStorage.setItem('omni-deniz-lig', JSON.stringify(lig))
      }
      return next
    })
  }

  const liste = useMemo(
    () => SORULAR_69.filter(s => kim === 'hepsi' || s.kim === kim),
    [kim],
  )
  const ozet = puanOzeti(cevap)
  const sube = SUBELER.find(s => s.kod === kod)!
  const bloklar = [...new Set(liste.map(s => s.blok))]

  function say(rol: Kim) {
    const grup = SORULAR_69.filter(s => s.kim === rol)
    const dolu = grup.filter(s => cevap[s.kod] !== undefined).length
    return `${dolu}/${grup.length}`
  }

  return (
    <div style={{ background: '#F4F7FB', minHeight: '100vh', color: INK, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ background: BLUE, color: 'white', padding: '22px 22px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.75 }}>omniDeniz · 69 soru</div>
            <h1 style={{ margin: '4px 0 0', fontSize: 28, letterSpacing: '-0.03em' }}>Giriş</h1>
          </div>
          <Link href="/hub/omni-deniz" style={{ color: 'white', fontSize: 13, alignSelf: 'center' }}>Lige dön</Link>
        </div>
      </header>

      <div style={{ padding: 18, display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <select value={kod} onChange={e => setKod(e.target.value)} style={sel}>
            {SUBELER.map(s => <option key={s.kod} value={s.kod}>{s.kod} · {s.ad}</option>)}
          </select>
          <select value={senaryo} onChange={e => setSenaryo(e.target.value as typeof senaryo)} style={sel}>
            {SENARYOLAR.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 8 }} className="dn-kim">
          {(['omni1', 'omni2', 'sube', 'gm'] as Kim[]).map(k => (
            <button key={k} onClick={() => setKim(kim === k ? 'hepsi' : k)} style={{
              textAlign: 'left', background: kim === k ? BLUE : 'white', color: kim === k ? 'white' : INK,
              border: `1px solid ${LINE}`, borderRadius: 10, padding: '10px 12px', cursor: 'pointer',
            }}>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{KIM[k]}</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{say(k)}</div>
            </button>
          ))}
        </div>

        <div style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 12, padding: '12px 14px', display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: 14 }}>
          <span><b>{sube.ad}</b> · {senaryo}</span>
          <span>Dolu {ozet.dolu}/{ozet.toplam}</span>
          <span>Hazırlık {ozet.hazirlik ?? '—'}</span>
          <span>Konum riski {ozet.konum ?? '—'}</span>
          <span>Açık kritik {ozet.kritikAcik}</span>
        </div>

        {bloklar.map(blok => (
          <section key={blok}>
            <h2 style={{ fontSize: 15, margin: '8px 0' }}>{blok}</h2>
            {liste.filter(s => s.blok === blok).map(s => {
              const sec = cevap[s.kod]
              const etiket = s.yon === 'risk' ? RISK : HAZIR
              return (
                <article key={s.kod} style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 12, padding: '12px 14px', marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12, color: '#5C6B7A' }}>
                    <span>{s.kod}{s.kritik ? ' · kritik' : ''} · ağırlık {s.agirlik}</span>
                    <span>{KIM[s.kim]}</span>
                  </div>
                  <p style={{ margin: '6px 0 10px', fontSize: 14 }}>{s.soru}</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {etiket.map((ad, i) => (
                      <button key={ad} onClick={() => isle(s.kod, i)} style={{
                        border: `1px solid ${sec === i ? BLUE : LINE}`,
                        background: sec === i ? '#E8F1FA' : 'white',
                        color: INK, borderRadius: 8, padding: '7px 10px', cursor: 'pointer', fontSize: 13,
                      }}>{i} {ad}</button>
                    ))}
                  </div>
                </article>
              )
            })}
          </section>
        ))}
      </div>
      <style>{`
        @media (max-width: 800px) {
          .dn-kim { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  )
}

const sel: CSSProperties = {
  background: 'white', border: `1px solid ${LINE}`, borderRadius: 8, padding: '8px 10px', fontSize: 14, color: INK,
}
