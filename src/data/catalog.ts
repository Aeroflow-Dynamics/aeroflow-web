export type Use = "Running" | "Training" | "Court" | "Travel" | "Everyday";
export type Product = {
  id: string; name: string; subtitle: string; price: string; uses: Use[]; color: string;
  image: string; imageAlt: string; flow: Record<"Run"|"Train"|"Court"|"Everyday"|"Travel", number>;
};

export const products: Product[] = [
  { id:"flow-tee-01", name:"FLOW TEE 01", subtitle:"Everyday Performance Tee", price:"Price to be confirmed", uses:["Running","Training","Everyday","Travel"], color:"Cloud", image:"https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=85", imageAlt:"Person moving outdoors in a light athletic top", flow:{Run:4,Train:5,Court:3,Everyday:5,Travel:5}},
  { id:"motion-short-01", name:"MOTION SHORT 01", subtitle:"Versatile Training Short", price:"Price to be confirmed", uses:["Running","Training","Court"], color:"Soft black", image:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85", imageAlt:"Relaxed outdoor training in natural daylight", flow:{Run:5,Train:5,Court:4,Everyday:3,Travel:3}},
  { id:"air-layer-01", name:"AIR LAYER 01", subtitle:"Lightweight Layer", price:"Price to be confirmed", uses:["Training","Travel","Everyday"], color:"Stone", image:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85", imageAlt:"Person in a light layer in an open training space", flow:{Run:3,Train:4,Court:3,Everyday:5,Travel:5}},
  { id:"court-polo-01", name:"COURT POLO 01", subtitle:"Technical Court Polo", price:"Price to be confirmed", uses:["Court","Everyday"], color:"Warm white", image:"https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1200&q=85", imageAlt:"Tennis player on a bright outdoor court", flow:{Run:2,Train:3,Court:5,Everyday:4,Travel:3}},
];

export const futureTaxonomy = ["Apparel","Accessories","Bags","Headwear","Socks","Court Equipment","Travel Essentials","Footwear"] as const;
