export default function ProductCard({ produit }) {
  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-start max-w-md">
        <div className="font-bold text-lg mb-3">{produit.nom}</div>
        <div className="mb-6 text-gray-600 text-base">{produit.prix}</div>
        <button className="bg-[#3b82ef] border border-[#3b82ef] text-black px-6 py-3 rounded shadow-sm text-base hover:bg-blue-50  transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
