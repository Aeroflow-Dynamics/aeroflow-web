import { useEffect, useRef } from "react";
import { X } from "lucide-react";
export function Modal({title,children,onClose,wide=false}:{title:string;children:React.ReactNode;onClose:()=>void;wide?:boolean}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const old=document.activeElement as HTMLElement; document.body.classList.add("locked"); ref.current?.focus(); const key=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose()}; addEventListener("keydown",key); return()=>{document.body.classList.remove("locked");removeEventListener("keydown",key);old?.focus()}},[onClose]);
 return <div className="modal" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><div className={`modal-panel ${wide?"wide":""}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} ref={ref}><div className="modal-head"><h2 id="modal-title">{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><X/></button></div>{children}</div></div>
}
