const getRecipes = async (query = "") => {
  let Api = "https://dummyjson.com/recipes";
  if (query !== "") {
    Api = `https://dummyjson.com/recipes/search?q=${query}`;
  }
  const response = await fetch(Api);
  const data = await response.json(); 
  return data;
};

const oneRecipe = async (id) => {
  const response = await fetch(`https://dummyjson.com/recipe/${id}`);
  const data = response.json();
  return data;
};



export { getRecipes, oneRecipe };
