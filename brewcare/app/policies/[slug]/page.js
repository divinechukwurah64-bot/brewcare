import {notFound} from 'next/navigation';
const TITLES={shipping:'Shipping Policy',returns:'Returns Policy',privacy:'Privacy Policy',terms:'Terms and Conditions'};
export default async function Policy({params}){const {slug}=await params;if(!TITLES[slug])notFound();return(<section className="page"><h2>{TITLES[slug]}</h2><p>This policy will be published before ordering opens.</p></section>)}
