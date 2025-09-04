'use client';
import { useEffect, useState } from 'react';
export default function Toast({ message, duration=2500 }){
  const [open,setOpen] = useState(!!message);
  useEffect(()=>{ if(message){ setOpen(true); const t=setTimeout(()=>setOpen(false), duration); return ()=>clearTimeout(t);} },[message,duration]);
  if(!open) return null;
  return <div className="toast">{message}</div>;
}
