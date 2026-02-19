export default function ProductCard({ item, onAdd }) {
  const outOfStock = item.stock === 0;

  return (
    <div className="rounded-2xl bg-white shadow-sm overflow-hidden hover:shadow-lg transition duration-300">

    
      <div className="h-48 w-full overflow-hidden relative">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover hover:scale-105 transition duration-300"
          loading="lazy"
        />

        
        <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-lg text-xs font-semibold shadow">
          ⭐ {item.rating}
        </div>
      </div>

      
      <div className="p-4 space-y-3">

        {/* Title + Price */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-base">{item.title}</h3>
            <p className="text-sm text-gray-500">
              {item.brand} • {item.category}
            </p>
          </div>

          <div className="font-bold text-lg text-orange-600">
            ₹{item.price}
          </div>
        </div>

        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
           30-40 mins Delivery
          </span>

          <button
            disabled={outOfStock}
            onClick={() => onAdd(item)}
            className={
              "px-4 py-2 rounded-full font-medium transition " +
              (outOfStock
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-orange-500 text-white hover:bg-orange-600")
            }
          >
            {outOfStock ? "Unavailable" : "Add"}
          </button>
        </div>

      </div>
    </div>
  );
}