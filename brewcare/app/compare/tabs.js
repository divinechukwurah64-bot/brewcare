'use client';
import Link from 'next/link';
import {useState} from 'react';
import './compare.css';
import Art from '../art';
import {PRODUCT_ITEMS,modelsFor} from '../../lib/data';

const TABS=[
  {id:'descaling',label:'Descalers',about:'Descalers remove limescale. Each one here is made for its own brand of machine, so they are not swaps for each other.'},
  {id:'water-filters',label:'Filters',about:'Filters reduce scale-forming minerals. Sage and De’Longhi filters are different parts and do not replace one another.'},
  {id:'cleaning-tablets',label:'Cleaning Tablets',about:'Cleaning tablets remove coffee oils and residue. They do not descale.'},
];
const PACKS={BEC250UK:'8 tablets',SCC101NEU0ZEU1:'6 sachets',DLSC500:'500 ml',DLSC002:'1 filter',SES008WHT0NEU1:'1 filter'};

export default function Tabs(){
  const [tab,setTab]=useState(TABS[0].id);
  const current=TABS.find((t)=>t.id===tab);
  const items=PRODUCT_ITEMS.filter((p)=>p.category===tab);
  return(<section className="page">
    <h2>Compare care products</h2>
    <div className="tabs" role="tablist" aria-label="Product type">
      {TABS.map((t)=>(<button key={t.id} type="button" role="tab" aria-selected={tab===t.id} aria-controls="panel" onClick={()=>setTab(t.id)}>{t.label}</button>))}
    </div>
    <div id="panel" role="tabpanel">
      <p>{current.about}</p>
      <p className="warn"><b>Check before you buy.</b> Match the product to your exact machine model and follow its manual.</p>
      <div className="cmp">{items.map((p)=>(<article key={p.slug}>
        <Art src={p.image} kind={p.category} label={p.name}/>
        <p className="kicker">{p.brand}</p>
        <h3>{p.name}</h3>
        <dl>
          <dt>Made for</dt><dd>{p.compat??'Check your machine manual'}</dd>
          <dt>Checked by BrewCare</dt><dd>{modelsFor(p.slug).join(', ')||'Not yet checked for a specific model'}</dd>
          <dt>Pack size</dt><dd>{PACKS[p.sku]??p.packLabel??'To be confirmed'}</dd>
          {p.price!=null&&<><dt>Price</dt><dd>£{p.price.toFixed(2)}</dd></>}
          {p.price!=null&&p.pack>1&&<><dt>Price per unit</dt><dd>£{(p.price/p.pack).toFixed(2)}</dd></>}
        </dl>
        <Link className="btn" href={`/shop/${p.slug}`}>View product</Link>{p.affiliateUrl&&<><a className="btn fill" href={p.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Buy at Ventori</a><small>Ad: we earn commission on this link.</small></>}
      </article>))}</div>
    </div>
  </section>);
}
