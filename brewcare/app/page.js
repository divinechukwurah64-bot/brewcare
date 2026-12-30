import Link from 'next/link';
import './home.css';
import {Hero,Products,Reveal} from './ui';
import {PHOTOS,MACHINES} from '../lib/data';

const WHY=[['Better taste','Old coffee oils can turn bitter and spoil a fresh shot.'],['Steady performance','Limescale can restrict water flow and affect temperature.'],['Longer care','Regular upkeep helps avoid build-up that strains parts.']];
const ROUTINE=[['After steaming milk','Wipe the steam wand and give a short burst of steam.'],['When your machine asks','Run the cleaning or descaling programme it prompts for.'],['On the schedule in your manual','Not every machine reminds you to descale, and filters need replacing.'],['For your exact model','Use the machine finder to see the routines we have checked.']];
const STEPS=[['Choose your machine','Pick your brand and model.'],['Check compatibility','We only list a match once it is verified.'],['Order your care','Ordering opens when supply and delivery are confirmed.']];
const FAQ=[['Is descaling the same as cleaning?','No. Descaling removes mineral deposits. Cleaning removes coffee oils and grounds.'],['How often should I descale?','It depends on your machine and water. For the Barista Express BES875, Sage gives 90 days at hardness level 4 and 60 days at level 6.'],['Which descaler should I use?','The one your manufacturer names. Check your manual before using anything else.'],['Can I order yet?','Not yet. We are confirming suppliers, compatibility and delivery first.']];

function Head({tag,title}){return <Reveal><p className="tag">{tag}</p><h2>{title}</h2></Reveal>}

function Cards({list,numbered}){return(<div className="grid">{list.map(([t,d],i)=>(<Reveal key={t} delay={i*0.1} className="tile">{numbered&&<b className="num">{i+1}</b>}<h3>{t}</h3><p>{d}</p></Reveal>))}</div>)}

export default function Home(){return(<>
<Hero title="Your coffee machine deserves better." image={PHOTOS.machine}><p>Cleaning, descaling and maintenance essentials for your coffee machine.</p><div className="row"><Link className="btn fill" href="/shop">Shop Coffee Care</Link><Link className="btn" href="/finder">Find Products for My Machine</Link></div></Hero>
<section className="section"><Head tag="Why it matters" title="Better care. Better coffee."/><Cards list={WHY}/></section>
<div className="band"><section className="section"><Head tag="Shop by need" title="Coffee care essentials"/><Products/></section></div>
<section className="section split"><Reveal x={-60}><img className="photo" src={PHOTOS.pour} alt="Espresso pouring into a small glass"/></Reveal><div><Head tag="Care guide" title="A simple routine"/>{ROUTINE.map(([t,d],i)=>(<Reveal key={t} delay={i*0.1} className="line"><h3>{t}</h3><p>{d}</p></Reveal>))}</div></section>
<div className="band dark"><section className="section"><Head tag="How it works" title="Three easy steps"/><Cards list={STEPS} numbered/></section></div>
<section className="section"><Head tag="Find your machine" title="Which machine do you have?"/><div className="row">{Object.keys(MACHINES).map((b)=><Link key={b} className="btn" href="/finder">{b}</Link>)}</div><p className="fine">Brand names identify machines only. BrewCare is not endorsed by these manufacturers.</p></section>
<div className="band"><section className="section"><Head tag="Questions" title="Good to know"/>{FAQ.map(([q,a])=>(<details key={q}><summary>{q}</summary><p>{a}</p></details>))}</section></div>
<section className="section"><Head tag="Need help?" title="Not sure what your machine needs?"/><Link className="btn fill" href="/contact">Contact us</Link></section>
</>)}
