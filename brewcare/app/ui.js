'use client';
import Link from 'next/link';
import {createContext,useContext,useEffect,useState} from 'react';
import {AnimatePresence,MotionConfig,motion,useMotionValueEvent,useScroll,useTransform} from 'framer-motion';
import {PRODUCTS,PRODUCT_ITEMS,modelsFor} from '../lib/data';
import './nav.css';
import Art from './art';

const Cart=createContext(null);
const ease=[0.2,0.7,0.2,1];
const LINKS=[['/','Home'],['/shop','Shop'],['/finder','Machine Finder'],['/compare','Compare'],['/journal','Guides'],['/about','About'],['/contact','Contact']];

function Header({count,openCart}){
  const [solid,setSolid]=useState(false);
  const [pill,setPill]=useState(false);
  const [menu,setMenu]=useState(false);
  const {scrollY}=useScroll();
  useMotionValueEvent(scrollY,'change',(y)=>{
    const prev=scrollY.getPrevious()||0;
    setSolid(y>30);
    if(y>prev&&y>120){setPill(true);setMenu(false)}
    else if(y<prev)setPill(false);
  });
  return(<>
    <header className={`${solid||menu?'solid':''} ${pill?'away':''}`}>
      <Link className="logo" href="/" onClick={()=>setMenu(false)}>BrewCare</Link>
      <div className="right">
        <nav id="menu" className={menu?'open':''}>
          {LINKS.map(([href,label])=><Link key={href} href={href} onClick={()=>setMenu(false)}>{label}</Link>)}
        </nav>
        
        <button className={`burger ${menu?'x':''}`} aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={()=>setMenu(!menu)}><i/><i/><i/></button>
      </div>
    </header>
    <button className={`pill ${pill?'show':''}`} onClick={()=>setPill(false)}>BREWCARE</button>
  </>);
}

export function Shell({children}){
  const [items,setItems]=useState({});
  const [ready,setReady]=useState(false);
  const [open,setOpen]=useState(false);
  const {scrollYProgress}=useScroll();
  useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem('bc'))||{})}catch{}setReady(true)},[]);
  useEffect(()=>{if(ready)try{localStorage.setItem('bc',JSON.stringify(items))}catch{}},[items,ready]);
  const add=(slug,qty)=>{setItems((c)=>({...c,[slug]:(c[slug]||0)+qty}));setOpen(true)};
  const remove=(slug)=>setItems(({[slug]:_,...rest})=>rest);
  const count=Object.values(items).reduce((a,b)=>a+b,0);
  return(<MotionConfig reducedMotion="user"><Cart.Provider value={add}>
    <motion.div className="bar" style={{scaleX:scrollYProgress}}/>
    <Header count={count} openCart={()=>setOpen(true)}/>
    <main>{children}</main>
    <footer>
      <div><b>BrewCare</b><p>Keep your coffee tasting its best.</p><p>Website by Dallas Empire</p></div>
      <div><Link href="/about">About BrewCare</Link><Link href="/#faq">FAQ</Link><Link href="/contact">Contact</Link>{['shipping','returns','privacy','terms','affiliate','cookies','recommendations'].map((p)=>(<Link key={p} href={`/policies/${p}`}>{p[0].toUpperCase()+p.slice(1)}</Link>))}</div>
    </footer>
    <AnimatePresence>{open&&(<motion.aside initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{ease}}>
      <button className="text" onClick={()=>setOpen(false)}>Close</button>
      <h2>Your cart</h2>
      {count===0&&<p>Your cart is empty.</p>}
      {[...PRODUCTS,...PRODUCT_ITEMS].filter((p)=>items[p.slug]).map((p)=>(<p key={p.slug}>{p.name} x {items[p.slug]} <button className="text" onClick={()=>remove(p.slug)}>Remove</button></p>))}
      <p>Checkout opens once supplier, delivery and payments are confirmed.</p>
    </motion.aside>)}</AnimatePresence>
  </Cart.Provider></MotionConfig>);
}

export function Reveal({children,delay=0,x=0,className}){
  return(<motion.div className={className} initial={{opacity:0,x,y:x?0:40,filter:'blur(8px)'}} whileInView={{opacity:1,x:0,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:0.2}} transition={{duration:0.7,delay,ease}}>{children}</motion.div>);
}

export function Hero({title,image,children}){
  const {scrollY}=useScroll();
  const y=useTransform(scrollY,[0,800],[0,160]);
  return(<section className="hero">
    <motion.div className="heroImg" style={{y}}><motion.img src={image} alt="" initial={{scale:1.2}} animate={{scale:1}} transition={{duration:1.2,ease}}/></motion.div>
    <div className="heroText">
      <h1>{title.split(' ').map((w,i)=>(<motion.span key={i} initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:i*0.1,duration:0.8,ease}}>{w}&nbsp;</motion.span>))}</h1>
      <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:0.8}}>{children}</motion.div>
    </div>
  </section>);
}

export function ProductCard({p}){
  return(<article><Link href={`/shop/${p.slug}`}><Art src={p.image} kind={p.category} label={p.name}/></Link>
    <small>{[p.brand,p.sku].filter(Boolean).join(", ")}</small><h3>{p.name}</h3><p>{p.text}</p><p>{modelsFor(p.slug).length?`Verified for ${modelsFor(p.slug).join(', ')}`:'Check compatibility before buying'}</p><p><b>{p.price!=null?`£${p.price.toFixed(2)}`:'Check latest price'}</b></p><Link className="btn" href={`/shop/${p.slug}`}>View Product</Link>{p.affiliateUrl&&<><a className="btn fill" href={p.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Buy at Ventori</a><small>Ad: we earn commission on this link.</small></>}</article>);
}

export function Products(){
  return(<div className="grid">{PRODUCTS.map((p,i)=>(<Reveal key={p.slug} delay={i*0.1}>
    <motion.article whileHover={{y:-10}}><Art kind={p.slug} label={p.name}/><h3>{p.name}</h3><p>{p.text}</p><Link className="btn" href={`/shop/${p.slug}`}>View Product</Link></motion.article>
  </Reveal>))}</div>);
}

// Set to true only when real products, fulfilment and checkout are connected.
const PURCHASING=false;

export function AddToCart({slug}){
  const add=useContext(Cart);
  const [qty,setQty]=useState(1);
  if(!PURCHASING)return(<div className="row"><button className="btn" disabled>Not yet available to buy</button></div>);
  return(<div className="row">
    <input type="number" min="1" max="20" value={qty} aria-label="Quantity" onChange={(e)=>setQty(Math.max(1,Number(e.target.value)||1))}/>
    <button className="btn fill" onClick={()=>add(slug,qty)}>Add to Cart</button>
  </div>);
}
