import type { Product } from "../data/catalog";
export type BagItem = {product: Product; size: string; quantity: number};
const key="aeroflow-concept-bag";
export function loadBag(): BagItem[]{
 try { const v:unknown=JSON.parse(localStorage.getItem(key)||"[]"); if(!Array.isArray(v)) return []; return v.filter((x):x is BagItem=>typeof x==="object"&&x!==null&&"product" in x&&"size" in x&&"quantity" in x); } catch{return []}
}
export function saveBag(items:BagItem[]){localStorage.setItem(key,JSON.stringify(items));}
