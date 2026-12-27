import React from 'react'

export default function BeerRow({ beer, onClick, onDelete }) {
  return <div className="beer-row">
    <button className="beer-row-main" onClick={onClick}>
      <div className="beer-list-art">{beer.photo_url ? <img src={beer.photo_url} alt="" /> : <span>🍺</span>}</div>
      <div className="beer-info"><strong>{beer.name}</strong><span>{beer.brewery || 'Birrificio non indicato'}</span><time>{beer.last_tasted_at ? String(beer.last_tasted_at).slice(0,10).split('-').reverse().join('/') : '—'}</time></div>
      <div className="beer-row-meta">
        <small>{beer.style || 'Stile non indicato'}</small>
        <small>{beer.country || 'Paese non indicato'}{beer.abv ? ' · ' + beer.abv + '%' : ''}</small>
        <div className="list-rating"><b>{'★'.repeat(Number(beer.rating || 0))}</b></div>
      </div>
    </button>
    <button className="delete-beer" onClick={onDelete} aria-label={'Elimina ' + beer.name} title="Elimina birra">×</button>
  </div>
}

