import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList"; // make sure file name matches
import products from "./data/product"; // this is now food data

export default function App() {
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  // 🔎 Filter foods
  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;

    return products.filter((p) => {
      return (
        p.title.toLowerCase().includes(q) ||
        p.restaurant.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.cuisine.toLowerCase().includes(q)
      );
    });
  }, [query]);

  // 🛒 Add to cart
  const handleAdd = (item) => {
    setCartCount((prev) => prev + 1);
    alert(`Added to cart: ${item.title} 🍽`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      <Navbar
        count={filteredProducts.length}
        query={query}
        setQuery={setQuery}
      />

      <div className="max-w-6xl mx-auto px-4 py-6">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl font-bold">Food Menu</h1>
            <p className="text-sm text-gray-600">
              Discover delicious meals near you 🍕
            </p>
          </div>

          <div className="rounded-2xl border bg-white px-4 py-3 shadow-sm">
            🛒 Cart Items:{" "}
            <span className="font-bold text-orange-600">
              {cartCount}
            </span>
          </div>
        </div>

        {/* Food List */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border bg-white p-6 text-center">
            <p className="font-semibold">No food found</p>
            <p className="text-sm text-gray-600">
              Try searching pizza, biryani, burger...
            </p>
          </div>
        ) : (
          <ProductList
            products={filteredProducts}
            onAdd={handleAdd}
          />
        )}
      </div>
    </div>
  );
}
