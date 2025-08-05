"use client";
import React, { useEffect, useState } from "react";
import { getRecipes } from "../Api_calls/api";

function Search() {
  const [seacrh, setSearch] = useState("");

async function getRecipe(){
const response=await getRecipes(seacrh);
console.log(response,"page");
}

useEffect(
  ()=>{
getRecipe(seacrh)
  },
  [seacrh]
)

  console.log(seacrh);
  return (
    <div className="mb-6">
      <input
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="Search recipe..."
        value={seacrh}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
      />
    </div>
  );
}

export default Search;
