import { ShoppingCart } from "lucide-react";
import ProductList from "./components/products/ProductList";
import produits from "./data/produits";
function App() {
  return (
    <div className="">
      <div className="mt-2 bg-gray-100 p-10  px-44">
        {/* Header */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center text-black text-4xl mb-3">
            <ShoppingCart className="w-10 h-10 mr-3 text-[#3b82ef]" color="currentColor" />
            <span className="font-extrabold">Shopping Cart Example</span>
          </div>
          <div className="text-center text-gray-700 text-xl">
            A practical example of React Context for state management
          </div>
        </div>
        {/* Products */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-black">Products</h2>
          <div className="">
            <ProductList produits={produits}></ProductList>
          </div>
        </div>
        {/* Your Cart */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold mb-5 text-black">Your Cart</h2>
          <div className="bg-white rounded-lg shadow p-10 text-center text-gray-600 text-lg">
            Your cart is empty
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
