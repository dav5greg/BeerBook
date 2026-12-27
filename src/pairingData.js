// Fonte unica degli stili usati nel modulo e negli abbinamenti.
export const BEER_STYLES = ['Lager', 'Pils', 'Ale', 'Blanche', 'Belga', 'Rossa', 'Sour', 'Stout', 'Altro']

// Consigli editoriali indicativi, non regole assolute. Altro resta selezionabile
// ma non riceve consigli generici indistinti.
const foods = [
  ['pizza','Pizza'], ['carne','Carne'], ['pesce','Pesce'], ['crostacei','Crostacei'],
  ['formaggi','Formaggi'], ['salumi','Salumi'], ['fritti','Fritti'], ['pasta','Pasta'],
  ['risotti','Risotti'], ['speziato','Cucina speziata'], ['dolci','Dolci'],
  ['cioccolato','Cioccolato'], ['vegetariani','Piatti vegetariani'], ['burger','Hamburger']
]
export const FOODS = foods.map(([id,label]) => ({id,label}))

const profiles = {
  Lager: { description:'Fresca e generalmente delicata, con un equilibrio che accompagna piatti semplici.', examples:['Birra Moretti','Peroni'], pairs:{pizza:'La freschezza bilancia mozzarella e condimenti.',fritti:'La carbonazione rinfresca dopo la frittura.',pesce:'Il profilo delicato non sovrasta il pesce.',salumi:'La freschezza contrasta la componente grassa.',burger:'Un accompagnamento semplice per hamburger non troppo intensi.'}},
  Pils: { description:'Chiara, secca e moderatamente amara, adatta a sapori puliti e salati.', examples:['Pilsner Urquell','Jever Pilsener'], pairs:{pizza:'L’amaro e la carbonazione riequilibrano la parte grassa.',pesce:'Il finale pulito accompagna preparazioni delicate.',crostacei:'La freschezza valorizza i sapori marini senza coprirli.',salumi:'L’amaro contrasta la grassezza.',fritti:'La carbonazione alleggerisce la percezione dell’untuosità.',formaggi:'Preferire formaggi freschi o poco stagionati.'}},
  Ale: { description:'Categoria ampia: i consigli sono orientativi e variano molto secondo intensità, malto e luppolo.', examples:['Sierra Nevada Pale Ale','Fuller’s London Pride'], pairs:{carne:'Le note maltate possono accompagnare la rosolatura.',burger:'Il malto sostiene il gusto della carne; scegliere una Ale non troppo amara.',pizza:'Una Ale equilibrata accompagna condimenti di media intensità.',salumi:'Il corpo e la componente maltata possono bilanciare la sapidità.',formaggi:'Adatta a formaggi di media intensità; verificare il profilo della singola Ale.'}},
  Blanche: { description:'Birra di frumento, spesso fresca e speziata, con note agrumate.', examples:['Hoegaarden Original','Blanche de Bruxelles'], pairs:{pesce:'Le note agrumate accompagnano preparazioni delicate.',crostacei:'La freschezza sostiene il gusto marino.',formaggi:'Preferire formaggi freschi e cremosi.',vegetariani:'Si abbina bene a verdure ed erbe aromatiche.',speziato:'La freschezza può accompagnare spezie moderate, senza eccesso di piccante.'}},
  Belga: { description:'Categoria molto ampia: i consigli sono generali, da adattare alla singola birra.', examples:['Leffe Blonde','Westmalle Tripel'], pairs:{formaggi:'La complessità aromatica può sostenere formaggi di media intensità.',carne:'Le note maltate e speziate possono accompagnare carni saporite.',salumi:'La carbonazione può bilanciare grasso e sapidità.',dolci:'Preferire birre belghe maltate e non troppo secche, con dolci di intensità adeguata.',pizza:'Una belga chiara ed equilibrata può accompagnare pizze saporite.'}},
  Rossa: { description:'Categoria di colore, non uno stile univoco: consigli orientativi per rosse maltate.', examples:['Kilkenny Irish Cream Ale','Smithwick’s Red Ale'], pairs:{carne:'Le note maltate possono accompagnare carni arrostite.',burger:'La dolcezza maltata sostiene carne e condimenti.',salumi:'Il malto può bilanciare la sapidità.',formaggi:'Preferire formaggi semistagionati.',pizza:'Si presta a condimenti saporiti, senza eccesso di amaro.'}},
  Sour: { description:'Birra caratterizzata da acidità variabile; scegliere l’intensità in base al piatto.', examples:['Berliner Weisse','Rodenbach Classic'], pairs:{fritti:'L’acidità e la carbonazione contrastano la componente grassa.',formaggi:'Può accompagnare formaggi cremosi, evitando combinazioni eccessivamente acide.',crostacei:'Una Sour delicata può valorizzare preparazioni semplici.',dolci:'Una Sour fruttata può creare contrasto con dolci non troppo acidi.',vegetariani:'L’acidità può vivacizzare piatti di verdure ricchi o cremosi.'}},
  Stout: { description:'Note tostate e spesso di caffè o cacao, con intensità variabile.', examples:['Guinness Draught','Murphy’s Irish Stout'], pairs:{cioccolato:'Le note tostate e di cacao creano un richiamo aromatico.',dolci:'Adatta a dessert al cioccolato o al caffè, senza eccessiva dolcezza.',carne:'Una Stout moderata accompagna carni arrosto e brasate.',burger:'Le note tostate richiamano la rosolatura della carne.',formaggi:'Può accompagnare formaggi stagionati, dosando l’intensità.'}},
  Altro: { description:'Stile non specificato: scegli uno stile più preciso per ottenere consigli mirati.', examples:[], pairs:{}}
}
export const STYLE_PROFILES = profiles
export const PAIRINGS = BEER_STYLES.flatMap(style => Object.entries(profiles[style]?.pairs || {}).map(([food,reason]) => ({style,food,reason})))
export const foodLabel = id => FOODS.find(f => f.id === id)?.label || id
