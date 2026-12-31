import Link from 'next/link';
import {notFound} from 'next/navigation';
import {AddToCart} from '../../ui';
import {PRODUCTS,PRODUCT_ITEMS,modelsFor,AFFILIATE_DISCLOSURE} from '../../../lib/data';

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
    {item?.image?<img className="photo" src={item.image} alt={item.name}/>:<div className="soon">Product photo to follow</div>}
    <div>
      <h2>{p.name}</h2>
      {p.brand&&<p>{p.brand}</p>}
      <p>{p.text??PRODUCTS.find((x)=>x.slug===p.category)?.text}</p>
      <p>Price: {item?.price!=null?`£${item.price.toFixed(2)}`:'to be confirmed'}</p>
      {item?.pack&&<p>Pack size: {item.pack}</p>}
      <p>Compatibility: {models.join(', ')||'not yet verified'}</p>
      <p>Instructions: {item?.use??'follow the pack and your machine manual'}</p>
      <p>Delivery: to be confirmed</p>
      {!item&&(listed.length?listed.map((x)=><p key={x.slug}><Link href={`/shop/${x.slug}`}><u>{x.name}</u></Link></p>):<p>No products are listed in this category yet.</p>)}
      {canRefer?(<>
        <a className="btn fill" href={item.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Check price at supplier</a>
        <p className="fineprint">{AFFILIATE_DISCLOSURE}</p>
      </>):<AddToCart slug={p.slug}/>}
    </div>
  </section>);
}
