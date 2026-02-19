import React from "react";

const Navbar = ({ count, query, setQuery }) => {
  return (
    <div className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        
        {/* Logo / Brand */}
        <div className="font-bold text-xl text-orange-600">
          FoodieHub 
          <span className="text-sm font-medium text-gray-500 ml-1">
            (Food Express)
          </span>
        </div>

        {/* Right Section */}
        <div className="ml-auto flex items-center gap-4">
          
          {/* Food Count */}
          <div className="hidden sm:block text-sm text-gray-600">
            Foods:{" "}
            <span className="font-semibold text-black">{count}</span>
          </div>

          {/* Search Input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search food, cuisine, restaurant..."
            className="px-4 py-2 rounded-full border border-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-orange-400 
                       focus:border-orange-400 text-sm w-52 sm:w-64"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
