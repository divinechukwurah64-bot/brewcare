import Link from 'next/link';
import {notFound} from 'next/navigation';
import '../../extra.css';
import {ARTICLES} from '../../../lib/data';
export default async function Article({params}){
  const {slug}=await params;
  const a=ARTICLES.find((x)=>x.slug===slug);
  if(!a)notFound();
  return(<article className="page story">
    <p className="kicker">{a.category}</p><h2>{a.title}</h2>
    {a.body?a.body.map(([h,t])=>(<div className="step" key={h}><h3>{h}</h3><p>{t}</p></div>))
    :<p>We are checking manufacturer guidance before publishing these instructions. For now, follow your machine manual.</p>}
    <div className="row"><Link className="btn fill" href={`/shop/${a.product}`}>Related products</Link><Link className="btn" href="/journal">Back to Journal</Link></div>
  </article>);
}
