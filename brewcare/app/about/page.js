import Link from 'next/link';
import {Hero,Reveal} from '../ui';
import {PHOTOS} from '../../lib/data';
export const metadata={title:'About BrewCare',description:'What BrewCare does, how we check compatibility, and who built the site: Dallas Empire.'};
const SECTIONS=[
  ['What BrewCare is','BrewCare helps UK coffee machine owners work out what their machine needs. We bring cleaning tablets, descalers, water filters and care guides together in one place.'],
  ['What you can do here','Use the Machine Finder to pick your model, browse and search care products in the Shop, compare products of the same type, and read practical guides on cleaning, descaling and filters.'],
  ['How we check compatibility','We mark a product as verified for a machine only when a manufacturer or supplier source supports it. Sharing a brand name is not enough. Where we have not checked, we say so.'],
  ['How buying works','BrewCare is where you discover products. The supplier takes payment and handles delivery and returns. We may earn a commission from some links, and we say so.'],
  ['Who it is for','Home espresso and bean-to-cup owners, and small cafés that want a simple care routine.'],
  ['Built by Dallas Empire','This website was designed and built by Dallas Empire, a full-stack web development business that makes websites and web apps.'],
];
export default function About(){return(<>
  <Hero title="Coffee care without the confusion." image={PHOTOS.pour}/>
  <section className="section">
    {SECTIONS.map(([h,t])=>(<Reveal key={h} className="step"><h2>{h}</h2><p>{t}</p></Reveal>))}
    <div className="row"><Link className="btn fill" href="/finder">Find your machine</Link><Link className="btn" href="/contact">Contact us</Link></div>
  </section>
</>)}
