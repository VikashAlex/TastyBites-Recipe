import Link from "next/link";
import React from "react";

function CardUi({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden transform hover:-translate-y-1">
      {/* Image Section */}
      <div className="h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content Section */}
      <div className="p-4 space-y-2">
        {/* Title */}
        <h3 className="text-xl font-bold text-green-800 line-clamp-1">{product.name}</h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {product.tags.slice(1,3).map((tag, index) => (
            <span
              key={index}
              className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Info Row */}
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>🍽 {product.servings} Servings</span>
          <span>🔥 {product.caloriesPerServing} cal</span>
        </div>

        {/* Time & Difficulty */}
        <div className="flex justify-between text-sm text-gray-600">
          <span>⏱️ {product.prepTimeMinutes + product.cookTimeMinutes} min</span>
          <span>⚙️ {product.difficulty}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          ⭐ {product.rating} <span className="text-gray-400">({product.reviewCount} reviews)</span>
        </div>

        {/* Button */}
        <div className="pt-2">
          <Link  href={`/recipe/${product.id}`} className="w-full flex justify-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition duration-300">
            View Recipe
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CardUi;
