import Link from 'next/link';
import './shop.css';
import {PRODUCTS,PRODUCT_ITEMS} from '../../lib/data';

export default function Shop(){return(<section className="page">
  <h1>Shop</h1>
  <div className="row">{PRODUCTS.map((p)=><Link key={p.slug} className="btn" href={`/shop/${p.slug}`}>{p.name}</Link>)}</div>
  <div className="grid">{PRODUCT_ITEMS.map((p)=>(<article className="items" key={p.slug}>
    <img className="art" src={p.image} alt={`Illustration: ${p.name}`}/>
    <small>{p.brand} · {p.sku} · {p.pack}</small>
    <h3>{p.name}</h3>
    <p>{p.text}</p>
    <p><b>Compatibility:</b> {p.compat}</p>
    <Link className="btn" href={`/shop/${p.slug}`}>View Product</Link>
    <button className="btn" disabled>Coming Soon</button>
  </article>))}</div>
</section>)}
