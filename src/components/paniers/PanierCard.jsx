export default function PanierCard({ produit }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
          <div>
            <div className="font-semibold">{produit.nom}</div>
            <div className="text-gray-500">{produit.prix}</div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-2 hover:bg-gray-200 rounded">-</button>
            <span>{produit.quantite}</span>
            <button className="px-2 hover:bg-gray-200 rounded">+</button>
            <button
              className="text-red-600 hover:text-red-800 px-1"
              title="Remove"
            >
              🗑️
            </button>
          </div>
        </div> 
    </div>
  );
}


