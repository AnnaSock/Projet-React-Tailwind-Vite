import { ShoppingCart } from "lucide-react";
import ProductList from "./components/products/ProductList";
// import produits from "./data/produits";
import { useEffect, useState } from "react";
import SansProduit from "./components/paniers/SansProduit";
import Panier from "./components/paniers/Panier";
function App() {
  const [produits, setProduits] = useState([]);
  const [panier, setPanier] = useState([]);
  const [isClicked, setIsClicked] = useState(false);

  const addProduit = (produit) => {
    setPanier((prevPanier) => {
      return prevPanier.find((p) => p.id === produit.id)
        ? prevPanier
        : [...prevPanier, { ...produit, quantite: 1 }];
    });
    setIsClicked(true);
  };

  const fetchAll = async () => {
    try {
      const data = await fetch("http://localhost:3001/produits");
      const produits = await data.json();
      setProduits(produits);
    } catch (error) {
      return console.error("Erreur Serveur: ", error);
    }
  };

  useEffect(() => {
    fetchAll(), [];
  });

  return (
    <div className="">
      <div className="mt-2 bg-gray-100 p-10  px-40">
        {/* Header */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center text-black text-4xl mb-3">
            <ShoppingCart
              className="w-10 h-10 mr-3 text-[#3b82ef]"
              color="currentColor"
            />
            <span className="font-extrabold text-[1.5rem] ">
              Shopping Cart Example
            </span>
          </div>
          <div className="text-center text-gray-700 text-[1rem]">
            A practical example of React Context for state management
          </div>
        </div>
        {/* Products */}
        <div>
          <h2 className="text-[1.5rem] font-bold mb-6 text-black">Products</h2>
          <div className="">
            <ProductList
              produits={produits}
              addProduit={addProduit}
            ></ProductList>
          </div>
        </div>
        {/* Your Cart */}
        <div className="mt-14">
          <h2 className="text-[1.5rem] font-bold mb-5 text-black">Your Cart</h2>

          {isClicked ? (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold mb-4">Shopping Cart</h3>
              <Panier panier={panier}></Panier>
            </div>
          ) : (
            <SansProduit></SansProduit>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
