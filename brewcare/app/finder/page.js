'use client';
import Link from 'next/link';
import {useState} from 'react';
import {Products,Reveal} from '../ui';
import {MACHINES} from '../../lib/data';
export default function Finder(){const [brand,setBrand]=useState('');const [model,setModel]=useState('');return(<section className="page"><h2>Find your machine</h2><div className="row">{Object.keys(MACHINES).map((b)=>(<button key={b} className={brand===b?'btn fill':'btn'} onClick={()=>{setBrand(b);setModel('')}}>{b}</button>))}</div>{brand&&(<Reveal key={brand}><div className="row"><select value={model} onChange={(e)=>setModel(e.target.value)} aria-label="Machine model"><option value="">Choose your model</option>{MACHINES[brand].map((m)=><option key={m}>{m}</option>)}</select></div></Reveal>)}{model&&(<div key={model}><p>No products are verified for this model yet. These are the categories we are checking.</p><Products/></div>)}<p className="row">Can't find your machine? <Link href="/contact"><u>Contact us for help.</u></Link></p></section>)}
