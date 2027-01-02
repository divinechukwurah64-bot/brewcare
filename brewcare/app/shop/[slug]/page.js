import Link from 'next/link';
import {notFound} from 'next/navigation';
import Art from '../../art';
import {PRODUCTS,PRODUCT_ITEMS,modelsFor,AFFILIATE_DISCLOSURE,AD_NOTE} from '../../../lib/data';

export async function generateMetadata({params}){
  const {slug}=await params;
  const p=PRODUCT_ITEMS.find((x)=>x.slug===slug)||PRODUCTS.find((x)=>x.slug===slug);
  return p?{title:`${p.name} | BrewCare`}:{};
}

export default async function Product({params}){
  const {slug}=await params;
  const item=PRODUCT_ITEMS.find((x)=>x.slug===slug);
  const p=item||PRODUCTS.find((x)=>x.slug===slug);
  if(!p)notFound();
  const listed=item?[]:PRODUCT_ITEMS.filter((x)=>x.category===slug);
  const models=modelsFor(slug);
  const canRefer=Boolean(item?.affiliateUrl)&&item.availability==='available';
  return(<section className="page split">
    <Art src={item?.image} kind={item?.category??slug} label={p.name}/>
    <div>
      <h2>{p.name}</h2>
      {p.brand&&<p>{[p.brand,p.sku].filter(Boolean).join(", ")}</p>}
      <p>{p.text??PRODUCTS.find((x)=>x.slug===p.category)?.text}</p>
      <p>Price: {item?.price!=null?`£${item.price.toFixed(2)}`:'check latest price'}</p>
      {item?.pack&&<p>Pack size: {item.pack}</p>}
      {item?.features&&<ul>{item.features.map((f)=><li key={f}>{f}</li>)}</ul>}
      <p>Compatibility: {item?.compat??(models.join(', ')||'not yet verified')}</p>
      <p>Instructions: {item?.use??'follow the pack and your machine manual'}</p>
      {item&&<p>{item.affiliateUrl?'Sold by Ventori, who handle payment, delivery and returns.':'Supplier: not yet confirmed. BrewCare does not sell or ship this item.'}</p>}
      {item?.details&&<><h3 style={{marginTop:'1.5rem'}}>Product and safety information</h3><p style={{whiteSpace:'pre-line'}}>{item.details}</p></>}
      {!item&&(listed.length?listed.map((x)=><p key={x.slug}><Link href={`/shop/${x.slug}`}><u>{x.name}</u></Link></p>):<p>No products are listed in this category yet.</p>)}
      {canRefer?(<>
        <a className="btn fill" href={item.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Buy at Ventori</a>
        <p className="fineprint">{AD_NOTE}</p>
        <p className="fineprint">{AFFILIATE_DISCLOSURE}</p>
      </>):item&&<button className="btn" disabled>Coming Soon</button>}
    </div>
    {item?.gallery&&<div className="gallery">{item.gallery.map((src,i)=><img key={src} src={src} loading="lazy" alt={`${p.name}, supplier image ${i+2}`}/>)}</div>}
  </section>);
}
