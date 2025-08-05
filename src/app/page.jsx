import React from "react";
import { getRecipes } from "./Api_calls/api";
import Link from "next/link";
import CardUi from "./components/CardUi";
import Slides from "./components/Slides";

async function Page() {
  const recipe = await getRecipes();
  const data = recipe.recipes;
  const popular = data.slice(2, 6);
  const latest = data.slice(8, 12);
  const featured = data.slice(20, 24);
  const images = data.slice(19, 24);
  console.log(popular,"helo");
  return (
    <section>
      {/* ---------------- Hero Section ---------------- */}
      <div className="bg-green-100 py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-8 md:mb-0 px-4">
            <h1 className="text-4xl font-bold text-green-800 mb-4">
              Discover Delicious Recipes Everyday
            </h1>
            <p className="text-gray-700 mb-6">
              Explore a variety of tasty dishes from around the world. Simple,
              quick, and healthy recipes for every taste!
            </p>
            <Link href="/recipes" className="bg-green-700 text-white px-6 py-2 rounded hover:bg-green-800 transition" >
              Explore Recipes</Link>
          </div>
          <Slides images={images}/>
        </div>
      </div>

      {/* ---------------- Popular Recipes ---------------- */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center text-green-800 mb-10">
            Popular Recipes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {popular.map((product) => {
              return <CardUi product={product} key={product.id} />;
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Latest Recipes ---------------- */}
      <section className="py-12 px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-green-800 mb-6">
            Latest Recipes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {latest.map((product) => {
              return <CardUi product={product} key={product.id} />;
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Featured Recipes ---------------- */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-green-800 mb-6">
            Featured Recipes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((product) => {
              return <CardUi product={product} key={product.id} />;
            })}
          </div>
        </div>
      </section>

    </section>
  );
}

export default Page;
