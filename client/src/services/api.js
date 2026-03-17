import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
  withCredentials: false,
});

export const generateRecipe = (ingredients) =>
  API.post("/generate-recipe", { ingredients }).then((res) => res.data);

export const saveRecipe = (payload) =>
  API.post("/save-recipe", payload).then((res) => res.data);

export const getMyRecipes = (user_id) =>
  API.get("/my-recipes", { params: { user_id } }).then((res) => res.data);

export const deleteRecipe = (id) =>
  API.delete(`/delete-recipe/${id}`).then((res) => res.data);