import {notFound} from 'next/navigation';
import {AddToCart} from '../../ui';
import {PRODUCTS} from '../../../lib/data';
export default async function Product({params}){const {slug}=await params;const p=PRODUCTS.find((x)=>x.slug===slug);if(!p)notFound();return(<section className="page split"><div className="soon">Product photo to follow</div><div><h2>{p.name}</h2><p>{p.text}</p><p>Price: to be confirmed</p><p>Compatibility: not yet verified</p><p>Instructions: follow the pack and your machine manual</p><p>Delivery: to be confirmed</p><AddToCart slug={p.slug}/></div></section>)}
