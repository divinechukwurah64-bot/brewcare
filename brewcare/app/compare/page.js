import Link from 'next/link';
import '../extra.css';
import {COMPARE,PRODUCTS,PRODUCT_ITEMS,modelsFor} from '../../lib/data';
export const metadata={title:'Compare care products | BrewCare'};

// Real products replace the category columns as soon as any are listed.
const columns=()=>PRODUCT_ITEMS.length
  ?PRODUCT_ITEMS.map((i)=>({...COMPARE.find((c)=>c.slug===i.category),...i}))
  :COMPARE.map((c)=>({...c,name:PRODUCTS.find((p)=>p.slug===c.slug).name}));

const ROWS=[
  ['Brand',(c)=>c.brand],
  ['Product type',(c)=>PRODUCTS.find((p)=>p.slug===c.category)?.name],
  ['Key difference',(c)=>c.text],
  ['Purpose',(c)=>c.purpose??'General upkeep'],
  ['Not a substitute',(c)=>c.notFor??'Cleaning or descaling products'],
  ['Compatible models',(c)=>modelsFor(c.slug).join(', ')||'Check your manual before buying'],
  ['Pack size',(c)=>c.pack??'To be confirmed'],
  ['Price',(c)=>c.price!=null?`£${c.price.toFixed(2)}`:'To be confirmed'],
  ['Price per unit',(c)=>c.pack&&c.price!=null?`£${(c.price/c.pack).toFixed(2)}`:'To be confirmed'],
  ['How to use',(c)=>c.use??'Follow the pack and your machine manual'],
];

export default function Compare(){
  const cols=columns();
  return(<section className="page">
    <h2>Compare care products</h2>
    <p>Products with different jobs are not interchangeable.</p>
    <div className="scroll"><table>
      <thead><tr><td/>{cols.map((c)=><th key={c.slug}>{c.name}</th>)}</tr></thead>
      <tbody>{ROWS.map(([label,get])=>(<tr key={label}><th scope="row">{label}</th>{cols.map((c)=><td key={c.slug}>{get(c)}</td>)}</tr>))}
      <tr><td/>{cols.map((c)=><td key={c.slug}><Link className="btn" href={`/shop/${c.slug}`}>View</Link></td>)}</tr></tbody>
    </table></div>
  </section>);
}
