import {notFound} from 'next/navigation';
const TITLES={shipping:'Shipping Policy',returns:'Returns Policy',privacy:'Privacy Policy',terms:'Terms and Conditions',affiliate:'Affiliate Disclosure'};
export default async function Policy({params}){const {slug}=await params;if(!TITLES[slug])notFound();return(<section className="page"><h2>{TITLES[slug]}</h2><p>{slug==='affiliate'?'Some links on BrewCare may become referral links. If you buy through one, BrewCare may earn a commission. No referral links are active yet.':'This policy will be published before ordering opens.'}</p></section>)}
