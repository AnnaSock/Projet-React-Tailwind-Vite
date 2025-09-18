import ProductCard from "./ProductCard";

export default function ProductList({produits, addProduit}) {
  return (
      <div className="flex justify-evenly gap-3 ">
        {produits.map((p, index)=>(
        <ProductCard key={index} produit= {p} addProduit={addProduit}></ProductCard>
      ))
      }
      </div>
      
  )
}
