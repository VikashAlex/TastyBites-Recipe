import React from "react";
import { getRecipes } from "../Api_calls/api";
import CardUi from "../components/CardUi";
import Search from "../components/Search";

async function Page() {
  const data = await getRecipes();
  const products = data.recipes;
  

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
      <div className="md:w-1/4 w-full bg-green-50 p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4 text-green-700">Filter Recipes</h2>
        {/* Search */}
        <Search/>

        {/* Category Filter */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Category</h3>
          <div className="space-y-1 text-sm text-gray-700">
            <label><input type="checkbox" className="mr-2" />Breakfast</label><br />
            <label><input type="checkbox" className="mr-2" />Lunch</label><br />
            <label><input type="checkbox" className="mr-2" />Dinner</label><br />
            <label><input type="checkbox" className="mr-2" />Snacks</label>
          </div>
        </div>

        {/* Cuisine Filter */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Cuisine</h3>
          <div className="space-y-1 text-sm text-gray-700">
            <label><input type="checkbox" className="mr-2" />Indian</label><br />
            <label><input type="checkbox" className="mr-2" />Italian</label><br />
            <label><input type="checkbox" className="mr-2" />Chinese</label><br />
            <label><input type="checkbox" className="mr-2" />Mexican</label>
          </div>
        </div>

        {/* Prep Time */}
        <div>
          <h3 className="font-semibold mb-2">Prep Time</h3>
          <div className="space-y-1 text-sm text-gray-700">
            <label><input type="radio" name="prep" className="mr-2" />Under 30 min</label><br />
            <label><input type="radio" name="prep" className="mr-2" />30–60 min</label><br />
            <label><input type="radio" name="prep" className="mr-2" />Over 60 min</label>
          </div>
        </div>
      </div>

      <div className="md:w-3/4 w-full">
        <h2 className="text-2xl font-semibold mb-6 text-green-800">All Recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {
            products.map((product)=>{
              return <CardUi product={product} key={product.id}/>
            })
          }
        </div>
      </div>

    </section>
  );
}

export default Page;
