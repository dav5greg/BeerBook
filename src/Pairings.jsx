import React, { useState } from 'react'
import { BEER_STYLES, FOODS, PAIRINGS, STYLE_PROFILES, foodLabel } from './pairingData'

export default function Pairings({ beers, initialStyle = '', onOpenBeer }) {
  const [mode,setMode] = useState(initialStyle ? 'beer' : '')
  const [choice,setChoice] = useState(initialStyle)
  const [query,setQuery] = useState('')
  const [ownedOnly,setOwnedOnly] = useState(false)
  const [showAll,setShowAll] = useState(false)
  const list = mode === 'food' ? FOODS.map(f => ({value:f.id,label:f.label})) : BEER_STYLES.map(style => ({value:style,label:style}))
  const matches = list.filter(item => item.label.toLocaleLowerCase('it').includes(query.trim().toLocaleLowerCase('it')))
  const pairs = PAIRINGS.filter(p => mode === 'food' ? p.food === choice : p.style === choice)
  const profile = STYLE_PROFILES[choice]
  const owned = mode === 'food' ? beers.filter(b => pairs.some(p => p.style === b.style)) : beers.filter(b => b.style === choice)
  const visiblePairs = mode === 'food' && ownedOnly ? pairs.filter(p => owned.some(b => b.style === p.style)) : pairs
  const shownOwned = showAll ? owned : owned.slice(0,4)
  function changeMode(next) { setMode(next); setChoice(''); setQuery(''); setOwnedOnly(false); setShowAll(false) }
  function choose(value) { setChoice(value); setQuery(''); setOwnedOnly(false); setShowAll(false) }
  return <section className="page pairing-page">
    <div className="page-heading library-heading"><div><h1>Abbinamenti</h1><p>Scopri cosa mangiare e cosa bere insieme.</p></div></div>
    {!mode && <div className="pairing-entry">
      <button type="button" className="pairing-entry-card" onClick={()=>changeMode('food')}><span className="pairing-entry-icon">🍽️</span><span><strong>Cerca per cibo</strong><small>Scegli una categoria e scopri gli stili di birra consigliati.</small></span><span aria-hidden="true">›</span></button>
      <button type="button" className="pairing-entry-card" onClick={()=>changeMode('beer')}><span className="pairing-entry-icon">🍺</span><span><strong>Cerca per birra</strong><small>Scegli uno stile e scopri i cibi da abbinare.</small></span><span aria-hidden="true">›</span></button>
    </div>}
    {mode && <>
      <div className="pairing-mode-switch" aria-label="Modalità di ricerca"><button type="button" aria-pressed={mode==='food'} onClick={()=>changeMode('food')}>Per cibo</button><button type="button" aria-pressed={mode==='beer'} onClick={()=>changeMode('beer')}>Per birra</button></div>
      <label className="field pairing-search"><span>{mode==='food'?'Scegli una categoria di cibo':'Scegli uno stile di birra'}</span><input value={query} onChange={e=>{setQuery(e.target.value);setChoice('');setShowAll(false);setOwnedOnly(false)}} placeholder={mode==='food'?'Cerca, ad esempio Pizza':'Cerca, ad esempio Blanche'} /></label>
      {!choice && <div className="pairing-options">{matches.map(item=><button type="button" key={item.value} onClick={()=>choose(item.value)}><span>{item.label}</span><span aria-hidden="true">›</span></button>)}{!matches.length && <p className="muted">Nessun risultato. Prova un altro termine.</p>}</div>}
      {choice && <div className="pairing-results">
        <h2>{mode==='food'?foodLabel(choice):choice}</h2>
        {mode==='beer' && profile?.description && <p>{profile.description}</p>}
        {mode==='food' && owned.length>0 && <label className="pairing-owned-toggle"><input type="checkbox" checked={ownedOnly} onChange={e=>setOwnedOnly(e.target.checked)}/> Solo stili presenti nel mio archivio</label>}
        <h3>{mode==='food'?'Stili di birra consigliati':'Cibi consigliati'}</h3>
        {!pairs.length && <p className="muted">Nessun abbinamento editoriale disponibile per questo stile. Seleziona uno stile più specifico quando possibile.</p>}
        {pairs.length>0 && !visiblePairs.length && <p className="muted">Nessuno degli stili consigliati è presente nel tuo archivio.</p>}
        {visiblePairs.map(p => <article className="pairing-result-card" key={p.style+p.food}><h4>{mode==='food'?p.style:foodLabel(p.food)}</h4><p>{p.reason}</p>{mode==='food' && <><small>Esempi di birre: {STYLE_PROFILES[p.style]?.examples.join(' · ') || 'Non disponibili'}</small>{owned.some(b=>b.style===p.style) && <small className="pairing-owned-label">Presente nel tuo archivio</small>}</>}</article>)}
        {mode==='beer' && profile?.examples.length>0 && <div className="pairing-examples"><h3>Esempi di birre</h3><p>{profile.examples.join(' · ')}</p></div>}
        {pairs.length>0 && <div className="pairing-owned"><h3>{mode==='food'?'Birre abbinate nel tuo archivio':'Le tue birre di questo stile'}</h3>{owned.length ? <><div className="pairing-options">{shownOwned.map(b=><button type="button" key={b.id} onClick={()=>onOpenBeer(b)}><span>{b.name}<small>{b.style}</small></span><span aria-hidden="true">›</span></button>)}</div>{owned.length>4 && <button type="button" className="secondary-button" onClick={()=>setShowAll(!showAll)}>{showAll?'Mostra meno':'Mostra tutte ('+owned.length+')'}</button>}</> : <p className="muted">Nessuna birra corrispondente nel tuo archivio.</p>}</div>}
      </div>}
    </>}
    <p className="pairing-disclaimer">Consigli indicativi basati sullo stile, non su una degustazione della singola birra.</p>
  </section>
}
