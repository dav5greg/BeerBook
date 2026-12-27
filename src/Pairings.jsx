import BeerRow from './BeerRow'
import React, { useState } from 'react'
import { BEER_STYLES, FOODS, PAIRINGS, STYLE_PROFILES, foodLabel } from './pairingData'

export default function Pairings({ beers, initialStyle = '', onOpenBeer, onDeleteBeer }) {
  const [mode,setMode] = useState(initialStyle ? 'beer' : 'food')
  const [choice,setChoice] = useState(initialStyle)
  const [query,setQuery] = useState('')
  const [showAll,setShowAll] = useState(false)
  const list = mode === 'food' ? FOODS.map(f => ({value:f.id,label:f.label})) : BEER_STYLES.map(style => ({value:style,label:style}))
  const matches = list.filter(item => item.label.toLocaleLowerCase('it').includes(query.trim().toLocaleLowerCase('it')))
  const pairs = PAIRINGS.filter(p => mode === 'food' ? p.food === choice : p.style === choice)
  const profile = STYLE_PROFILES[choice]
  const owned = mode === 'food' ? beers.filter(b => pairs.some(p => p.style === b.style)) : beers.filter(b => b.style === choice)
  const shownOwned = showAll ? owned : owned.slice(0,4)
  function changeMode(next) { setMode(next); setChoice(''); setQuery('');  setShowAll(false) }
  function choose(value) { setChoice(value); setQuery('');  setShowAll(false) }
  return <section className="page pairing-page">
    <div className="page-heading library-heading"><div><h1>Abbinamenti</h1><p>Scopri cosa mangiare e cosa bere insieme.</p></div></div>
      <div className="pairing-mode-switch" aria-label="Modalità di ricerca"><button type="button" aria-pressed={mode==='food'} onClick={()=>changeMode('food')}>Per cibo</button><button type="button" aria-pressed={mode==='beer'} onClick={()=>changeMode('beer')}>Per birra</button></div>
      <div className="field pairing-search"><label htmlFor="pairing-query">{mode==='food'?'Scegli una categoria di cibo':'Scegli uno stile di birra'}</label><div className="library-search-row pairing-search-row"><div className="search-box search-with-clear"><span>⌕</span><input id="pairing-query" value={query} onChange={e=>{setQuery(e.target.value);setChoice('');setShowAll(false);}} placeholder={mode==='food'?'Cerca, ad esempio Pizza':'Cerca, ad esempio Blanche'} />{query && <button type="button" className="clear-search-button" onPointerDown={e=>e.preventDefault()} onMouseDown={e=>e.preventDefault()} onClick={e=>{e.preventDefault();e.stopPropagation();setQuery('');setChoice('');setShowAll(false);}} aria-label="Cancella ricerca" title="Cancella ricerca">×</button>}</div></div></div>
      {!choice && <div className="pairing-options">{matches.map(item=><button type="button" key={item.value} onClick={()=>choose(item.value)}><span>{item.label}</span><span aria-hidden="true">›</span></button>)}{!matches.length && <p className="muted">Nessun risultato. Prova un altro termine.</p>}</div>}
      {choice && <div className="pairing-results">
        <div className="pairing-selection-heading"><button type="button" className="brand home-back-button pairing-selection-back" aria-label={mode==='food'?'Torna alla lista dei cibi':'Torna alla lista delle birre'} title={mode==='food'?'Torna alla lista dei cibi':'Torna alla lista delle birre'} onClick={()=>{setChoice('');setQuery('');setShowAll(false)}}><svg className="back-icon-svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5.5 5.5 12 12 18.5"/><path d="M5.5 12h13"/></svg></button><h2>{mode==='food'?foodLabel(choice):choice}</h2></div>
        {mode==='beer' && profile?.description && <p>{profile.description}</p>}
        <h3>{mode==='food'?'Stili di birra consigliati':'Cibi consigliati'}</h3>
        {!pairs.length && <p className="muted">Nessun abbinamento editoriale disponibile per questo stile. Seleziona uno stile più specifico quando possibile.</p>}
        {pairs.map(p => <article className="pairing-result-card" key={p.style+p.food}><h4>{mode==='food'?p.style:foodLabel(p.food)}</h4><p>{p.reason}</p>{mode==='food' && <><small>Esempi di birre: {STYLE_PROFILES[p.style]?.examples.join(' · ') || 'Non disponibili'}</small>{owned.some(b=>b.style===p.style) && <small className="pairing-owned-label">Presente nel tuo archivio</small>}</>}</article>)}
        {mode==='beer' && profile?.examples.length>0 && <div className="pairing-examples"><h3>Esempi di birre</h3><p>{profile.examples.join(' · ')}</p></div>}
        {pairs.length>0 && <div className="pairing-owned"><h3>{mode==='food'?'Birre abbinate nel tuo archivio':'Le tue birre di questo stile'}</h3>{owned.length ? <><div className="library-list pairing-beer-list">{shownOwned.map(b=><BeerRow key={b.id} beer={b} onClick={()=>onOpenBeer(b)} onDelete={()=>onDeleteBeer(b)} />)}</div>{owned.length>4 && <button type="button" className="secondary-button" onClick={()=>setShowAll(!showAll)}>{showAll?'Mostra meno':'Mostra tutte ('+owned.length+')'}</button>}</> : <p className="muted">Nessuna birra corrispondente nel tuo archivio.</p>}</div>}
      </div>}
  </section>
}
