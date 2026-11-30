'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  SUBELER, TIPLER, BLOKLAR, KRITIK, EKIP, KATMANLAR,
  hazirlik, konum, bant, BANT_RENK, katmanSkor, type Tip, type Sube,
} from '@/lib/omni-deniz'

const BLUE = '#00529B'
const INK = '#0B1F33'
const LINE = '#E4E8EE'
const PAPER = '#F4F7FB'

export default function OmniDenizPage() {
  const [kayit, setKayit] = useState<Record<string, { hazirlik: number | null, konum: number | null }>>({})
  const [tip, setTip] = useState<Tip | 'Tümü'>('Tümü')
  const [secili, setSecili] = useState('3390')

  useEffect(() => {
    const raw = localStorage.getItem('omni-deniz-lig')
    if (raw) setKayit(JSON.parse(raw))
  }, [])

  const puan = (s: Sube) => kayit[s.kod]?.hazirlik ?? hazirlik(s)
  const risk = (s: Sube) => kayit[s.kod]?.konum ?? konum(s)

  const lig = useMemo(() => {
    const liste = tip === 'Tümü' ? SUBELER : SUBELER.filter(s => s.tip === tip)
    return [...liste].sort((a, b) => puan(b) - puan(a) || risk(a) - risk(b))
  }, [tip, kayit])
  const sube = SUBELER.find(s => s.kod === secili) ?? lig[0]
  const katman = katmanSkor(sube)
  const ort = Math.round(SUBELER.reduce((a, s) => a + puan(s), 0) / SUBELER.length)
  const lider = [...SUBELER].sort((a, b) => puan(b) - puan(a))[0]

  const tipOrt = TIPLER.map(t => {
    const grup = SUBELER.filter(s => s.tip === t)
    const h = Math.round(grup.reduce((a, s) => a + puan(s), 0) / grup.length)
    return { t, h, n: grup.length }
  }).sort((a, b) => b.h - a.h)

  return (
    <div style={{ background: PAPER, minHeight: '100vh', color: INK, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ background: BLUE, color: 'white', padding: '28px 28px 22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.75 }}>DenizBank · pilot</div>
            <h1 style={{ margin: '6px 0 0', fontSize: 34, fontWeight: 650, letterSpacing: '-0.03em' }}>omniDeniz</h1>
            <p style={{ margin: '8px 0 0', maxWidth: 640, fontSize: 14, lineHeight: 1.5, opacity: 0.9 }}>
              Şube hazırlık ligi. Sıra, deprem konumuna göre değil. Şubenin kapatabildiği işe göre.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link href="/hub/omni-deniz/form" style={{ color: 'white', fontSize: 13, background: 'rgba(255,255,255,.14)', padding: '8px 12px', borderRadius: 8, textDecoration: 'none' }}>
              69 soru
            </Link>
            <Link href="/hub/omni-deniz/dedis" style={{ color: 'white', fontSize: 13, border: '1px solid rgba(255,255,255,.35)', padding: '8px 12px', borderRadius: 8, textDecoration: 'none' }}>
              DEDIS formu
            </Link>
          </div>
        </div>
      </header>

      <div style={{ padding: '18px 28px 40px', display: 'grid', gap: 16 }}>
        <p style={{ margin: 0, fontSize: 13, color: '#3E4C59', background: 'white', border: `1px solid ${LINE}`, borderRadius: 10, padding: '10px 14px' }}>
          16 halka açık İstanbul şubesi. Puanlar pilot modeldir, saha denetimi değildir. denizWatch formu dolunca sıra güncellenir.
        </p>

        <section className="dn-kpis">
          {[
            ['Pilot şube', '16'],
            ['Ortalama hazırlık', String(ort)],
            ['Lider', `${lider.ad}`],
            ['denizWatch', '4 kişilik nöbet'],
          ].map(([k, v]) => (
            <div key={k} style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 12, padding: '14px 16px' }}>
              <div style={{ fontSize: 12, color: '#5C6B7A' }}>{k}</div>
              <div style={{ fontSize: 22, fontWeight: 650, marginTop: 4, letterSpacing: '-0.03em' }}>{v}</div>
            </div>
          ))}
        </section>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Tümü', ...TIPLER] as const).map(t => (
            <button key={t} onClick={() => setTip(t)} style={{
              border: `1px solid ${tip === t ? BLUE : LINE}`,
              background: tip === t ? BLUE : 'white',
              color: tip === t ? 'white' : INK,
              borderRadius: 999, padding: '6px 12px', fontSize: 13, cursor: 'pointer',
            }}>{t}</button>
          ))}
        </div>

        <div className="dn-split">
          <section style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 14, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#5C6B7A' }}>
                  {['#', 'Şube', 'Kod', 'Tip', 'Hazırlık', 'Konum', 'Bant'].map(h => (
                    <th key={h} style={{ padding: '12px 12px', fontWeight: 600, borderBottom: `1px solid ${LINE}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lig.map((s, i) => {
                  const p = puan(s)
                  const band = bant(p)
                  const on = s.kod === sube.kod
                  return (
                    <tr key={s.kod} onClick={() => setSecili(s.kod)} style={{ cursor: 'pointer', background: on ? '#E8F1FA' : 'transparent' }}>
                      <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums' }}>{i + 1}</td>
                      <td style={{ padding: '11px 12px' }}>
                        <div style={{ fontWeight: 640 }}>{s.ad}</div>
                        <div style={{ color: '#5C6B7A', fontSize: 12 }}>{s.ilce}</div>
                      </td>
                      <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums' }}>{s.kod}</td>
                      <td style={{ padding: '11px 12px' }}>{s.tip}</td>
                      <td style={{ padding: '11px 12px', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{p}</td>
                      <td style={{ padding: '11px 12px', color: '#5C6B7A', fontVariantNumeric: 'tabular-nums' }}>{risk(s)}{kayit[s.kod] ? ' · form' : ''}</td>
                      <td style={{ padding: '11px 12px', color: BANT_RENK[band], fontWeight: 650 }}>{band}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </section>

          <section style={{ display: 'grid', gap: 12 }}>
            <div style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 14, padding: 16 }}>
              <div style={{ fontSize: 12, color: '#5C6B7A' }}>Seçili şube</div>
              <div style={{ fontSize: 22, fontWeight: 650, letterSpacing: '-0.03em' }}>{sube.ad}</div>
              <div style={{ fontSize: 13, color: '#5C6B7A', marginBottom: 12 }}>{sube.kod} · {sube.tip} · {sube.ilce}</div>
              <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
                <div><b style={{ fontSize: 28 }}>{puan(sube)}</b><div style={{ fontSize: 12, color: '#5C6B7A' }}>Hazırlık</div></div>
                <div><b style={{ fontSize: 28 }}>{risk(sube)}</b><div style={{ fontSize: 12, color: '#5C6B7A' }}>Konum riski</div></div>
              </div>
              {katman.map((v, i) => (
                <div key={KATMANLAR[i]} style={{ display: 'grid', gridTemplateColumns: '92px 1fr 28px', gap: 8, alignItems: 'center', marginTop: 5 }}>
                  <span style={{ fontSize: 11, color: '#3E4C59' }}>{KATMANLAR[i]}</span>
                  <span style={{ height: 7, background: '#E8EEF5', borderRadius: 99, overflow: 'hidden' }}>
                    <span style={{ display: 'block', width: `${v}%`, height: '100%', background: v < 45 ? '#B91C1C' : v < 65 ? '#C2410C' : BLUE }} />
                  </span>
                  <span style={{ fontSize: 11, fontVariantNumeric: 'tabular-nums' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 14, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 650, marginBottom: 10 }}>Tip ortalaması · hazırlık</div>
              {tipOrt.map(row => (
                <div key={row.t} style={{ display: 'grid', gridTemplateColumns: '78px 1fr 28px', gap: 8, alignItems: 'center', marginTop: 7 }}>
                  <span style={{ fontSize: 12 }}>{row.t}</span>
                  <span style={{ height: 10, background: '#E8EEF5', borderRadius: 99 }}>
                    <span style={{ display: 'block', width: `${row.h}%`, height: '100%', background: BLUE, borderRadius: 99 }} />
                  </span>
                  <span style={{ fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>{row.h}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="dn-split">
          <div style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 14, padding: 16 }}>
            <h2 style={{ margin: '0 0 4px', fontSize: 18 }}>denizWatch</h2>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#3E4C59', lineHeight: 1.5 }}>
              FEMA mahalle nöbetinin banka hali. İki risk uzmanı Omniversel ekibinden. Şube yetkilisi ve genel müdürlük DenizBank’tan.
            </p>
            <div className="dn-team">
              {EKIP.map(e => (
                <div key={e.rol} style={{ border: `1px solid ${LINE}`, borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: BLUE }}>{e.rol}</div>
                  <div style={{ fontWeight: 650, marginTop: 4 }}>{e.kisi}</div>
                  <div style={{ fontSize: 13, color: '#3E4C59', marginTop: 4 }}>{e.is}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: INK, color: 'white', borderRadius: 14, padding: 16 }}>
            <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>Haftalık sekiz</h2>
            <p style={{ margin: '0 0 10px', fontSize: 13, opacity: 0.75 }}>Nöbetçi şubenin yürüyüş listesi. Kritik bayrak kapanmadan liga puan yazılmaz.</p>
            <ol style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, fontSize: 14 }}>
              {KRITIK.map(k => <li key={k}>{k}</li>)}
            </ol>
          </div>
        </section>

        <section style={{ background: 'white', border: `1px solid ${LINE}`, borderRadius: 14, padding: 16 }}>
          <h2 style={{ margin: '0 0 4px', fontSize: 18 }}>69 soru, 14 blok</h2>
          <p style={{ margin: '0 0 12px', fontSize: 13, color: '#3E4C59' }}>
            HFE-360 şube formu. Akbank adı yok. Ölçek 0–3, ağırlık ayrı. ISO 22301, ISO 31000, ISO 27001, NIST, FEMA, BDDK İSP.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
            {BLOKLAR.map(b => (
              <div key={b.ad} style={{ border: `1px solid ${LINE}`, borderRadius: 10, padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <b style={{ fontSize: 14 }}>{b.ad}</b>
                  <span style={{ color: BLUE, fontVariantNumeric: 'tabular-nums' }}>{b.adet}</span>
                </div>
                <div style={{ fontSize: 12, color: '#5C6B7A', marginTop: 6 }}>{b.standart}</div>
                <div style={{ fontSize: 12, marginTop: 4 }}>{b.not}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <style>{`
        .dn-kpis, .dn-split, .dn-team { display: grid; gap: 12px; }
        .dn-kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .dn-split { grid-template-columns: minmax(0, 1.35fr) minmax(260px, 0.85fr); gap: 16px; }
        .dn-team { grid-template-columns: 1fr 1fr; gap: 10px; }
        @media (max-width: 900px) {
          .dn-kpis, .dn-split, .dn-team { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
