import ProductCard from "./ProductCard";

export default function ProductList({produits}) {
  return (
      <div className="flex justify-evenly gap-3 scroll-px-20">
        {produits.map((p, index)=>(
        <ProductCard key={index} produit= {p}></ProductCard>
      ))
      }
      </div>
      
  )
}
