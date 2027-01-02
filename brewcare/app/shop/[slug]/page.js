import Link from 'next/link';
import {notFound} from 'next/navigation';
import Art from '../../art';
import '../shop.css';
import {PRODUCTS,PRODUCT_ITEMS,AD_NOTE} from '../../../lib/data';

const find=(slug)=>PRODUCT_ITEMS.find((x)=>x.slug===slug);

export async function generateMetadata({params}){
  const {slug}=await params;
  const p=find(slug)||PRODUCTS.find((x)=>x.slug===slug);
  return p?{title:`${p.name} | BrewCare`}:{};
}

export default async function Product({params}){
  const {slug}=await params;
  const item=find(slug);
  const category=PRODUCTS.find((x)=>x.slug===slug);
  if(!item&&!category)notFound();

  if(!item){
    const listed=PRODUCT_ITEMS.filter((x)=>x.category===slug);
    return(<section className="page">
      <h2>{category.name}</h2>
      <p>{category.text}</p>
      {listed.map((x)=><p key={x.slug}><Link href={`/shop/${x.slug}`}><u>{x.name}</u></Link></p>)}
      {!listed.length&&<p>No products are listed in this category yet.</p>}
    </section>);
  }

  return(<section className="page">
    <div className="buy">
      <Art src={item.image} kind={item.category} label={item.name}/>
      <div>
        <h1>{item.name}</h1>
        <p className="price">{item.price!=null?`£${item.price.toFixed(2)}`:'Check latest price'}</p>
        <a className="btn fill" href={item.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Buy at Ventori</a>
        <p className="fineprint">{AD_NOTE}</p>
        <p className="fineprint">Sold by Ventori, who handle payment, delivery and returns.</p>
      </div>
    </div>
    <div className="about-product">
      <h3>Product and safety information</h3>
      <p>{item.details??item.text}</p>
      <h3>Before you use it</h3>
      <p>Check your exact machine model, and follow the pack and your machine manual.</p>
    </div>
    {item.gallery&&<div className="gallery">{item.gallery.map((src,i)=><img key={src} src={src} loading="lazy" alt={`${item.name}, supplier image ${i+2}`}/>)}</div>}
  </section>);
}
