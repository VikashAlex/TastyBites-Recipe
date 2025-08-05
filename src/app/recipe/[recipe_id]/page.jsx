import { oneRecipe } from "@/app/Api_calls/api";
import React from "react";

async function page({ params }) {
  const { recipe_id } = params;
  const recipe = await oneRecipe(recipe_id);
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4 text-center">{recipe.name}</h1>

      <div className="w-full grid grid-cols-2 gap-5">
        <div className="col-span-1">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="rounded-lg w-full mb-6 shadow-lg"
          />
        </div>
        <div className="col-span-1">
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 mb-6">
            <div>
              <strong>Prep Time:</strong> {recipe.prepTimeMinutes} mins
            </div>
            <div>
              <strong>Cook Time:</strong> {recipe.cookTimeMinutes} mins
            </div>
            <div>
              <strong>Calories:</strong> {recipe.caloriesPerServing} kcal
            </div>
            <div>
              <strong>Servings:</strong> {recipe.servings}
            </div>
            <div>
              <strong>Cuisine:</strong> {recipe.cuisine}
            </div>
            <div>
              <strong>Difficulty:</strong> {recipe.difficulty}
            </div>
            <div>
              <strong>Rating:</strong> {recipe.rating} ⭐
            </div>
            <div>
              <strong>Reviews:</strong> {recipe.reviewCount}
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
            <ul className="list-none space-y-1 flex gap-2 flex-wrap">
              {recipe?.ingredients?.map((item, index) => (
                <li key={index} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">{item}</li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Instructions</h2>
            <ol className="list-decimal list-inside space-y-2">
              {recipe?.instructions?.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {recipe.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
