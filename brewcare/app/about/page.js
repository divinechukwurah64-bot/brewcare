import {Hero,Reveal} from '../ui';
import {PHOTOS} from '../../lib/data';
export default function About(){return(<><Hero title="Coffee care without the confusion." image={PHOTOS.pour}/><section className="section"><Reveal><h2>At BrewCare, we believe looking after your coffee machine should be simple.</h2></Reveal><Reveal delay={0.1}><p>We're building a specialist destination for coffee machine cleaning, descaling and maintenance products, helping coffee lovers find the right care essentials.</p></Reveal></section></>)}
