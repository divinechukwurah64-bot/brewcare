'use client';
import Link from 'next/link';
import {useState} from 'react';
import './finder.css';
import {Reveal} from '../ui';
import {MACHINES,MATCHES,PRODUCT_ITEMS,MACHINE_IMAGES,MACHINE_IMAGE_CAPTIONS,MACHINE_BRAND_IMAGES,PHOTOS} from '../../lib/data';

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
  const machineImage=model?MACHINE_IMAGES[`${brand}|${model}`]:null;
  const machineCaption=model?(MACHINE_IMAGE_CAPTIONS[`${brand}|${model}`]||`${brand} reference photo. Exact model appearance may vary.`):'';
  const hasVerifiedProducts=found.length>0;
  return(<section className="page">
    <h2>Find your machine</h2>
    <div className="row">{Object.keys(MACHINES).map((b)=>(<button key={b} className={brand===b?'btn fill':'btn'} aria-pressed={brand===b} onClick={()=>{setBrand(b);setQuery('');setVariant('')}}>{b}</button>))}</div>
    <div className="row">
      <div className="combo" onBlur={(e)=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
        <input role="combobox" aria-expanded={open&&!!brand} aria-controls="models" aria-label="Coffee machine model" autoComplete="off" value={query} disabled={!brand} placeholder="Enter your coffee machine model…" onFocus={()=>setOpen(true)} onClick={()=>setOpen(true)} onKeyDown={(e)=>{if(e.key==='Escape')setOpen(false)}} onChange={(e)=>{setQuery(e.target.value);setVariant('');setOpen(true)}}/>
        {open&&brand&&(<ul id="models" role="listbox">
          {models.filter((m)=>model||m.toLowerCase().includes(typed.toLowerCase())).map((m)=>(<li key={m} role="option" aria-selected={m===model}><button type="button" onClick={()=>{setQuery(m);setVariant('');setOpen(false)}}>{m}</button></li>))}
          <li className="hint">Not listed? Type your model.</li>
        </ul>)}
      </div>
      {base?.variants&&(<select value={variant} aria-label="Model variant" onChange={(e)=>setVariant(e.target.value)}><option value="">Choose your variant</option>{base.variants.map((v)=><option key={v}>{v}</option>)}</select>)}
    </div>
    {!brand&&<p className="row">Choose a brand to start.</p>}
    <div aria-live="polite">
    {brand&&typed&&!model&&<p className="row" role="status">We could not match that model. Check the label on your machine or <Link href="/contact"><u>contact us</u></Link>.</p>}
    {model&&!needsVariant&&(<Reveal key={`${model}${variant}`}>
      <section className="machine-profile" aria-label={`${brand} ${model} machine profile`}>
        <div className="machine-photo">
          {machineImage ? <>
            <img src={machineImage} alt={`${brand} ${model} coffee machine`} loading="eager" decoding="async" onError={(e)=>{const img=e.currentTarget;const brandFallback=MACHINE_BRAND_IMAGES[brand];if(!img.dataset.brandFallbackUsed&&brandFallback&&img.src!==brandFallback){img.dataset.brandFallbackUsed='true';img.src=brandFallback;img.alt=`Representative ${brand} coffee machine range photo, not a confirmed image of the selected model`;img.dataset.photoKind='brand';return;}if(!img.dataset.genericFallbackUsed){img.dataset.genericFallbackUsed='true';img.src=PHOTOS.machine;img.alt=`Generic coffee machine reference photo, not the selected ${brand} ${model}`;img.dataset.photoKind='generic';return;}img.style.display='none';img.parentElement.classList.add('image-failed');}} />
            <span className="photo-caption">{machineCaption}</span>
          </> : <div className="machine-photo-empty"><span>{brand}</span><small>Machine image coming soon</small></div>}
        </div>
        <div className="machine-copy">
          <span className="machine-kicker">BREWCARE MACHINE DIRECTORY</span>
          <h2>{model}</h2>
          <p className="machine-brand">{brand} coffee machine</p>
          <p>We have added this model to the BrewCare directory. We are checking its maintenance guidance and product compatibility before making recommendations.</p>
          <span className={`research-status ${hasVerifiedProducts?'is-verified':''}`}>{hasVerifiedProducts?'Verified care products available':'Compatibility research in progress'}</span>
        </div>
      </section>
      <h2 className="finder-section-title">Compatible products</h2>
      {found.length?(<div className="grid">{found.map((m)=>(<article key={m.slug}><h3>{m.item.name}</h3><p>Checked {m.checked}. Source: {m.source}</p><Link className="btn" href={`/shop/${m.slug}`}>View Product</Link></article>))}</div>)
      :(<div className="unverified-panel"><p><strong>We haven't verified a product for this exact model yet.</strong></p><p>We won't guess. Our team is checking the manufacturer's instructions and product documentation so we can recommend the right care products.</p><Link className="btn" href="/shop">Browse all care products</Link><Link className="text-link" href="/contact">Ask us about this machine</Link></div>)}
      <h2 style={{marginTop:'3rem'}}>Care routine</h2>
      {entry?.routine?.length?entry.routine.map((r)=>(<div className="step" key={r.task}><b>{r.when}</b><p>{r.task}</p>{r.slug&&<Link href={`/shop/${r.slug}`}><u>About this product type</u></Link>}<small>Source: <a href={r.sourceUrl} target="_blank" rel="noreferrer"><u>{r.source}</u></a></small></div>))
      :<p>We have not checked a schedule for this model yet. Follow your machine manual.</p>}
      <p className="row">Cleaning removes coffee oils. Descaling removes limescale. <Link href="/journal/cleaning-vs-descaling"><u>Read the difference</u></Link></p>
    </Reveal>)}
    </div>
  </section>);
}
