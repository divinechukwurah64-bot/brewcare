import {ARTICLES,PRODUCTS} from '../lib/data';

const SITE='https://brewcare.co.uk';

// Unstocked product listings are left out on purpose.
export default function sitemap(){
  const paths=[
    '','/shop','/finder','/compare','/journal','/about','/contact',
    ...PRODUCTS.map((p)=>`/shop/${p.slug}`),
    ...ARTICLES.map((a)=>`/journal/${a.slug}`),
    ...['shipping','returns','privacy','terms','affiliate'].map((p)=>`/policies/${p}`),
  ];
  return paths.map((p)=>({url:`${SITE}${p}`}));
}
