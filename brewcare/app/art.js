'use client';
import {useEffect,useRef,useState} from 'react';
// Shows the item's own photo. Without one, shows its name rather than a stand-in picture.
export default function Pic({src,label}){
  const [failed,setFailed]=useState('');
  const ref=useRef(null);
  useEffect(()=>{const i=ref.current;if(i&&i.complete&&!i.naturalWidth)setFailed(src)},[src]);
  if(!src||failed===src)return <div className="nameplate"><b>{label}</b><small>Photo coming soon</small></div>;
  return <img ref={ref} className="art shot" src={src} alt={label} onError={()=>setFailed(src)}/>;
}
