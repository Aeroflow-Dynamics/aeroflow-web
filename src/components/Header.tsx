import { useEffect, useState } from "react";
import { Menu, Search, UserRound, ShoppingBag, X } from "lucide-react";
import { goHomeHash, navigate } from "../lib/router";
export function Header({bagCount,onBag,onSearch,onAccount}:{bagCount:number;onBag:()=>void;onSearch:()=>void;onAccount:()=>void}){
 const [solid,setSolid]=useState(window.location.pathname!=="/"); const [menu,setMenu]=useState(false);
 useEffect(()=>{const fn=()=>setSolid(window.scrollY>50||window.location.pathname!=="/");fn();addEventListener("scroll",fn,{passive:true});return()=>removeEventListener("scroll",fn)},[]);
 const link=(label:string,id:string)=><button onClick={()=>{setMenu(false);goHomeHash(id)}}>{label}</button>;
 return <header className={`site-header ${solid||menu?"solid":""}`}><button className="wordmark" onClick={()=>navigate("/")}>AEROFLOW</button><nav className="desktop-nav" aria-label="Primary">{link("Women","products")}{link("Men","products")}{link("Move","movement")}{link("Collections","categories")}{link("Journal","journal")}</nav><div className="actions"><button onClick={onSearch} aria-label="Search"><Search/></button><button onClick={onAccount} aria-label="Account"><UserRound/></button><button onClick={onBag} aria-label={`Bag, ${bagCount} items`}><ShoppingBag/><b>{bagCount||""}</b></button><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div>{menu&&<nav className="mobile-nav" aria-label="Mobile">{link("Women","products")}{link("Men","products")}{link("Move","movement")}{link("Collections","categories")}{link("Journal","journal")}<button onClick={()=>{setMenu(false);onSearch()}}>Search</button><button onClick={()=>{setMenu(false);onAccount()}}>Account</button></nav>}</header>
}
