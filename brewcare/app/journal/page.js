'use client';
import Link from 'next/link';
import {useState} from 'react';
import '../extra.css';
import {Reveal} from '../ui';
import {ARTICLES,CATEGORIES} from '../../lib/data';
export default function Journal(){
  const [cat,setCat]=useState('All');
  const list=ARTICLES.filter((a)=>cat==='All'||a.category===cat);
  return(<section className="page">
    <h2>Coffee Care Journal</h2>
    <div className="row">{['All',...CATEGORIES.filter((c)=>ARTICLES.some((a)=>a.category===c))].map((c)=><button key={c} className={cat===c?'btn fill':'btn'} aria-pressed={cat===c} onClick={()=>setCat(c)}>{c}</button>)}</div>
    <div className="grid">{list.map((a,i)=>(<Reveal key={a.slug} delay={i*0.1}><article>
      {a.image&&<img className="thumb" src={a.image} alt={a.alt}/>}
      <p className="kicker">{a.category}</p><h3>{a.title}</h3>
      <Link className="btn" href={`/journal/${a.slug}`}>Read</Link>
    </article></Reveal>))}</div>
  </section>);
}
