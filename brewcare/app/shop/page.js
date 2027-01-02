'use client';
import {useState} from 'react';
import {ProductCard} from '../ui';
import {PRODUCTS,PRODUCT_ITEMS,modelsFor} from '../../lib/data';
export default function Shop(){
  const [f,setF]=useState({brand:'',category:'',machine:''});
  const [q,setQ]=useState('');
  const list=PRODUCT_ITEMS.filter((p)=>p.name.toLowerCase().includes(q.trim().toLowerCase())&&(!f.brand||p.brand===f.brand)&&(!f.category||p.category===f.category)&&(!f.machine||modelsFor(p.slug).includes(f.machine)));
  const select=(key,label,opts)=><select aria-label={label} value={f[key]} onChange={(e)=>setF({...f,[key]:e.target.value})}><option value="">{label}</option>{opts.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>;
  const same=(a)=>a.map((x)=>[x,x]);
  return(<section className="page"><h1>Shop</h1><div className="row">
    <input type="search" aria-label="Search products" placeholder="Search products" value={q} onChange={(e)=>setQ(e.target.value)}/>
    {select('brand','All brands',same([...new Set(PRODUCT_ITEMS.map((p)=>p.brand))]))}
    {select('category','All product types',PRODUCTS.map((p)=>[p.slug,p.name]))}
    {select('machine','Any machine',same([...new Set(PRODUCT_ITEMS.flatMap((p)=>modelsFor(p.slug)))]))}
  </div><p className="row"><a className="btn fill" href="https://partners.ventoricoffee.com/brewcare" target="_blank" rel="sponsored nofollow noopener noreferrer">Coffee machine care: shop at Ventori Coffee</a></p><small>Ad · We earn commission on qualifying purchases.</small>
  <div className="grid">{list.map((p)=><ProductCard key={p.slug} p={p}/>)}</div>{!list.length&&<p className="row">No products match yet. Try another filter.</p>}</section>);
}
