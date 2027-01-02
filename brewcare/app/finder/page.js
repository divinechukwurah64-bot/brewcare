'use client';
import Link from 'next/link';
import {useState} from 'react';
import './finder.css';
import {Reveal} from '../ui';
import Art from '../art';
import {MACHINES,MATCHES,PRODUCT_ITEMS,MACHINE_IMAGES,BRAND_IMAGES} from '../../lib/data';

export default function Finder(){
  const [brand,setBrand]=useState('');
  const [query,setQuery]=useState('');
  const [variant,setVariant]=useState('');
  const [open,setOpen]=useState(false);
  const models=MACHINES[brand]||[];
  const typed=query.trim();
  const model=models.find((m)=>m.toLowerCase()===typed.toLowerCase());
  const base=model&&MATCHES[`${brand}|${model}`];
  const entry=base?.variants?MATCHES[`${brand}|${model}|${variant}`]:base;
  const found=(entry?.products||[]).filter((m)=>m.status==='verified').map((m)=>({...m,item:PRODUCT_ITEMS.find((x)=>x.slug===m.slug)})).filter((m)=>m.item);
  const needsVariant=base?.variants&&!variant;
  return(<section className="page">
    <h2>Find your machine</h2>
    <div className="row">{Object.keys(MACHINES).map((b)=>(<button key={b} className={brand===b?'btn fill':'btn'} aria-pressed={brand===b} onClick={()=>{setBrand(b);setQuery('');setVariant('')}}>{b}</button>))}</div>
    <div className="row">
      <div className="combo" onBlur={(e)=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
        <input role="combobox" aria-expanded={open&&!!brand} aria-controls="models" aria-label="Coffee machine model" autoComplete="off" value={query} disabled={!brand} placeholder="Enter your coffee machine model…" onFocus={()=>setOpen(true)} onClick={()=>setOpen(true)} onKeyDown={(e)=>{if(e.key==='Escape')setOpen(false)}} onChange={(e)=>{setQuery(e.target.value);setVariant('');setOpen(true)}}/>
        {open&&brand&&(<ul id="models" role="listbox" onMouseDown={(e)=>e.preventDefault()}>
          {models.filter((m)=>model||m.toLowerCase().includes(typed.toLowerCase())).map((m)=>(<li key={m} role="option" aria-selected={m===model}><button type="button" onClick={()=>{setQuery(m);setVariant('');setOpen(false)}}>{m}</button></li>))}
          <li className="hint">{models.some((m)=>model||m.toLowerCase().includes(typed.toLowerCase()))?'Not listed? Type your model.':'No matching model. Check the label on your machine.'}</li>
        </ul>)}
      </div>
      {base?.variants&&(<select value={variant} aria-label="Model variant" onChange={(e)=>setVariant(e.target.value)}><option value="">Choose your variant</option>{base.variants.map((v)=><option key={v}>{v}</option>)}</select>)}
    </div>
    {!brand&&<p className="row">Choose a brand to start.</p>}
    {brand&&!model&&BRAND_IMAGES[brand]&&<div className="machine"><Art src={BRAND_IMAGES[brand]} label={`${brand} coffee machines`}/><div><p>{brand}</p><h3>Choose your model</h3><span>Pick or type your model to see its care information.</span></div></div>}
    <div aria-live="polite">
    {brand&&typed&&!model&&<p className="row" role="status">We could not match that model. Check the label on your machine or <Link href="/contact"><u>contact us</u></Link>.</p>}
    {model&&!needsVariant&&(<Reveal key={`${model}${variant}`}>
      <div className="machine"><Art src={MACHINE_IMAGES[`${brand}|${model}`]} kind="machine" label={`${brand} ${model}`}/><div><p>{brand}</p><h3>{model}</h3><span>Your care routine and recommendations are below.</span></div></div>
      <h2 style={{marginTop:'3rem'}}>Recommended care products</h2>
      {found.length?(<div className="grid">{found.map((m)=>(<article key={m.slug}><h3>{m.item.name}</h3><p>Checked {m.checked}. Source: {m.source}</p><div className="row">{m.item.affiliateUrl&&<a className="btn fill" href={m.item.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Buy at Ventori</a>}<Link className="btn" href={`/shop/${m.slug}`}>View Product</Link></div></article>))}</div>)
      :(<><p>{entry?"Product recommendations for this machine are currently being reviewed. We're checking manufacturer guidance and product compatibility before making recommendations.":'We have no verified products for this model yet.'}</p><div className="row"><Link className="btn fill" href="/shop">Browse all care products</Link><Link className="btn" href="/contact">Ask us about your machine</Link></div></>)}
      <h2 style={{marginTop:'3rem'}}>Care routine</h2>
      {entry?.routine?.length?entry.routine.map((r)=>(<div className="step" key={r.task}><b>{r.when}</b><p>{r.task}</p>{r.slug&&<Link href={`/shop/${r.slug}`}><u>About this product type</u></Link>}<small>Source: <a href={r.sourceUrl} target="_blank" rel="noreferrer"><u>{r.source}</u></a></small></div>))
      :<p>We have not checked a schedule for this model yet. Follow your machine manual.</p>}
      <p className="row">Cleaning removes coffee oils. Descaling removes limescale. <Link href="/journal/cleaning-vs-descaling"><u>Read the difference</u></Link></p>
    </Reveal>)}
    </div>
  </section>);
}
