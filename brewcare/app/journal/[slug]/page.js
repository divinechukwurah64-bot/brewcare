import Link from 'next/link';
import {notFound} from 'next/navigation';
import '../../extra.css';
import {ARTICLES} from '../../../lib/data';
export async function generateMetadata({params}){
  const {slug}=await params;
  const a=ARTICLES.find((x)=>x.slug===slug);
  return a?{title:`${a.title} | BrewCare`,description:a.body[0][1]}:{};
}
export default async function Article({params}){
  const {slug}=await params;
  const a=ARTICLES.find((x)=>x.slug===slug);
  if(!a)notFound();
  return(<article className="page story">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:a.title,publisher:{'@type':'Organization',name:'BrewCare'}})}}/>
    <p className="kicker">{a.category}</p><h2>{a.title}</h2>
    {a.image&&<img className="thumb wide" src={a.image} alt={a.alt}/>}
    {a.body.map(([h,t])=>(<div className="step" key={h}><h3>{h}</h3><p>{t}</p></div>))}
    <div className="step"><b>Sources</b>{a.sources.map((x)=>(<p key={x.url}><a href={x.url} target="_blank" rel="noreferrer"><u>{x.label}</u></a></p>))}</div>
    <div className="row"><Link className="btn fill" href={`/shop/${a.product}`}>Related products</Link><Link className="btn" href="/journal">Back to Journal</Link></div>
  </article>);
}
