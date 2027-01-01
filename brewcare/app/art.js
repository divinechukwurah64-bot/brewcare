'use client';
import {useEffect,useRef,useState} from 'react';
// Real photos (Unsplash) shown when we have no photo of the exact item. Always captioned as an example.
const u=(id)=>`https://images.unsplash.com/photo-${id}?fm=jpg&q=80&w=1200&auto=format&fit=crop`;
const EXAMPLES={
  'cleaning-tablets':u('1767515341418-2f67d387c88c'),
  descaling:u('1607273177127-47ec33b5be3f'),
  'water-filters':u('1616556425595-93db848a50c7'),
  maintenance:u('1767515341418-2f67d387c88c'),
  machine:u('1607273177127-47ec33b5be3f'),
};
export default function Pic({src,kind,label}){
  const [failed,setFailed]=useState('');
  const ref=useRef(null);
  useEffect(()=>{const i=ref.current;if(i&&i.complete&&!i.naturalWidth)setFailed(src)},[src]);
  if(!src||failed===src)return(<figure style={{margin:0}}>
    <img className="art" src={EXAMPLES[kind]??EXAMPLES.machine} alt={`Example photo for ${label}`}/>
    <figcaption style={{fontSize:'.8rem',marginBottom:'1rem'}}>{label} (example photo, not the actual item)</figcaption>
  </figure>);
  return <img ref={ref} className="art shot" src={src} alt={label} onError={()=>setFailed(src)}/>;
}
