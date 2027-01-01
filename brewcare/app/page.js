import Link from 'next/link';
import './home.css';
import {Hero,ProductCard,Reveal} from './ui';
import {PHOTOS,MACHINES,PRODUCT_ITEMS,ARTICLES} from '../lib/data';

const WHY=[['Find the right products','Start with your machine, not a guess.'],['Simpler maintenance','Clear routines for checked models.'],['Protect your machine','Regular care limits oil and limescale build-up.'],['Practical advice','Short guides with their sources.']];
const ROUTINE=[['After steaming milk','Wipe the steam wand and give a short burst of steam.'],['When your machine asks','Run the cleaning or descaling programme it prompts for.'],['On the schedule in your manual','Not every machine reminds you to descale, and filters need replacing.'],['For your exact model','Use the machine finder to see the routines we have checked.']];
const STEPS=[['Choose your machine','Pick your brand and model.'],['Check compatibility','We only list a match once it is verified.'],['Order your care','Ordering opens when supply and delivery are confirmed.']];
const FAQ=[['Is descaling the same as cleaning?','No. Descaling removes mineral deposits. Cleaning removes coffee oils and grounds.'],['How often should I descale?','It depends on your machine and water. For the Barista Express BES875, Sage gives 90 days at hardness level 4 and 60 days at level 6.'],['Which descaler should I use?','The one your manufacturer names. Check your manual before using anything else.'],['Can I order yet?','Not yet. We are confirming suppliers, compatibility and delivery first.']];

function Head({tag,title}){return <Reveal>{tag&&<p className="tag">{tag}</p>}<h2>{title}</h2></Reveal>}

function Cards({list,numbered}){return(<div className="grid">{list.map(([t,d],i)=>(<Reveal key={t} delay={i*0.1} className="tile">{numbered&&<b className="num">{i+1}</b>}<h3>{t}</h3><p>{d}</p></Reveal>))}</div>)}

export default function Home(){return(<>
<Hero title="Better Coffee Starts With Better Care." image={PHOTOS.machine}><p>Find the right cleaning, descaling and maintenance products for your machine.</p><div className="row"><Link className="btn fill" href="/finder">Find Products for My Machine</Link><Link className="btn" href="/shop">Explore Shop</Link></div></Hero>
<section className="section"><Head tag="" title="Which machine do you have?"/><div className="row">{Object.keys(MACHINES).map((b)=><Link key={b} className="btn" href="/finder">{b}</Link>)}</div></section>
<div className="band"><section className="section"><Head tag="" title="Featured care products"/><div className="grid">{PRODUCT_ITEMS.slice(0,3).map((p)=><ProductCard key={p.slug} p={p}/>)}</div></section></div>
<section className="section"><Head tag="Why it matters" title="Better care. Better coffee."/><Cards list={WHY}/></section>
<section className="section split"><Reveal x={-60}><img className="photo" src={PHOTOS.pour} alt="Espresso pouring into a small glass"/></Reveal><div><Head tag="Care guide" title="A simple routine"/>{ROUTINE.map(([t,d],i)=>(<Reveal key={t} delay={i*0.1} className="line"><h3>{t}</h3><p>{d}</p></Reveal>))}</div></section>
<div className="band dark"><section className="section"><Head tag="How it works" title="Three easy steps"/><Cards list={STEPS} numbered/></section></div>
<section className="section"><Head tag="" title="Coffee Care Journal"/><div className="grid">{ARTICLES.slice(-3).map((x)=><article key={x.slug}><Link href={`/journal/${x.slug}`}><img className="art" src={x.image} alt={x.alt}/><h3>{x.title}</h3><p>{x.body[0][1]}</p></Link></article>)}</div></section>
<section className="section"><Head tag="Trust" title="Why trust BrewCare"/><Cards list={[['Checked compatibility','A product is marked verified only when we have a source for it.'],['Clear about orders','You buy from the supplier, who handles payment, delivery and returns.'],['Honest about commission','Referral links will be disclosed where they appear.']]}/></section>
<div className="band" id="faq"><section className="section"><Head tag="Questions" title="Good to know"/>{FAQ.map(([q,a])=>(<details key={q}><summary>{q}</summary><p>{a}</p></details>))}</section></div>
<section className="section"><Head tag="Need help?" title="Not sure what your machine needs?"/><Link className="btn fill" href="/contact">Contact us</Link></section>
</>)}
