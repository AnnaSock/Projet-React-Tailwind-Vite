import PanierCard from "./PanierCard";

export default function Panier({panier}) {
  return (
    <div>
       {panier.map((p, index)=>(
                <PanierCard key={index} produit={p}></PanierCard>
       ))}
    </div>
  )
}
