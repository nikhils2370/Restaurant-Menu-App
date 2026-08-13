// Base URL for DummyJSON Recipes API
const BASE_URL = "https://dummyjson.com/recipes";

/**
 * 1. Sabhi recipes fetch karne ke liye function
 */
export const getAllRecipes = async () => {
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error("Recipes fetch karne me error aaya");
    }
    const data = await response.json();
    return data; // returns { recipes: [...], total: 50, skip: 0, limit: 30 }
  } catch (error) {
    console.error("Error in getAllRecipes:", error);
    throw error;
  }
};

/**
 * 2. Specific Recipe ID se fetch karne ke liye function
 */
export const getRecipeById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
      throw new Error(`Recipe ID ${id} fetch karne me error aaya`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error in getRecipeById (${id}):`, error);
    throw error;
  }
};

/**
 * 3. Recipe Search karne ke liye function
 */
export const searchRecipes = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search?q=${query}`);
    if (!response.ok) {
      throw new Error("Search karne me error aaya");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in searchRecipes:", error);
    throw error;
  }
};
