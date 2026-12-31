'use client';
import {useEffect,useRef,useState} from 'react';
// Original illustrations, used until approved photos are set as item.image.
const SHAPES={
'cleaning-tablets':<><rect x="55" y="70" width="90" height="100" rx="10" fill="#211C18"/><circle cx="100" cy="115" r="24" fill="#fff"/><ellipse cx="160" cy="165" rx="20" ry="9" fill="#fff"/></>,
descaling:<><rect x="85" y="30" width="30" height="24" fill="#211C18"/><rect x="62" y="52" width="76" height="125" rx="20" fill="#C49A6C"/><rect x="62" y="92" width="76" height="48" fill="#fff"/></>,
'water-filters':<><rect x="80" y="40" width="40" height="25" rx="6" fill="#211C18"/><rect x="68" y="62" width="64" height="115" rx="14" fill="#fff"/><path d="M100 90q22 30 0 44q-22-14 0-44" fill="#C49A6C"/></>,
maintenance:<><rect x="90" y="30" width="20" height="100" rx="10" fill="#C49A6C"/><rect x="72" y="125" width="56" height="20" fill="#211C18"/><path d="M76 145h48l8 35H68z" fill="#fff"/></>,
machine:<><rect x="30" y="40" width="140" height="135" rx="12" fill="#211C18"/><circle cx="70" cy="68" r="12" fill="#C49A6C"/><rect x="75" y="90" width="50" height="18" fill="#C49A6C"/><rect x="85" y="135" width="30" height="28" rx="6" fill="#fff"/></>};
function Art({kind,label}){return <svg className="art" viewBox="0 0 200 200" role="img" aria-label={`Illustration: ${label}`}>{SHAPES[kind]}</svg>}
// Shows the photo, or the illustration if the photo cannot load.
export default function Pic({src,kind,label}){
  const [failed,setFailed]=useState('');
  const ref=useRef(null);
  useEffect(()=>{const i=ref.current;if(i&&i.complete&&!i.naturalWidth)setFailed(src)},[src]);
  if(!src||failed===src)return <Art kind={kind} label={label}/>;
  return <img ref={ref} className="art shot" src={src} alt={label} onError={()=>setFailed(src)}/>;
}
