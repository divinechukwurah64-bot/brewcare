import Link from 'next/link';
import '../extra.css';
import {COMPARE,PRODUCTS} from '../../lib/data';
export const metadata={title:'Compare care products | BrewCare'};
const ROWS=[
  ['Purpose',(c)=>c.purpose],
  ['Not a substitute',(c)=>c.notFor],
  ['Compatible models',()=>'None verified yet'],
  ['Pack size',(c)=>c.pack??'To be confirmed'],
  ['Price per unit',(c)=>c.pack&&c.price?`£${(c.price/c.pack).toFixed(2)}`:'To be confirmed'],
  ['How to use',()=>'Follow the pack and your machine manual'],
];
export default function Compare(){return(<section className="page">
  <h2>Compare care products</h2>
  <p>These do different jobs and are not interchangeable.</p>
  <div className="scroll"><table>
    <thead><tr><td/>{COMPARE.map((c)=><th key={c.slug}>{PRODUCTS.find((p)=>p.slug===c.slug).name}</th>)}</tr></thead>
    <tbody>{ROWS.map(([label,get])=>(<tr key={label}><th scope="row">{label}</th>{COMPARE.map((c)=><td key={c.slug}>{get(c)}</td>)}</tr>))}
    <tr><td/>{COMPARE.map((c)=><td key={c.slug}><Link className="btn" href={`/shop/${c.slug}`}>View</Link></td>)}</tr></tbody>
  </table></div>
</section>)}
