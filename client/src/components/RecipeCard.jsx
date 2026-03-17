import React, { useState } from "react";
import { Bookmark, BookmarkCheck, Trash2 } from "lucide-react";
import { saveRecipe, deleteRecipe } from "../services/api";
import toast from "react-hot-toast";

const RecipeCard = ({ recipe }) => {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [recipeId, setRecipeId] = useState(null);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const ingredients = recipe?.ingredients || [];
  const steps = recipe?.steps || [];

  if (!recipe) return null;

  const handleSave = async () => {
    if (!storedUser) {
      toast.error("Please login to save recipes");
      return;
    }

    if (saved) {
      toast("Recipe already saved!");
      return;
    }

    setSaving(true);

    try {
      const cleanIngredients = ingredients.map((i) => i.replace(/\*\*/g, ""));
      const cleanSteps = steps.map((s) => s.replace(/\*\*/g, ""));

      const payload = {
        user_id: storedUser.google_id,
        title: recipe.title,
        ingredients: cleanIngredients,
        steps: cleanSteps,
      };

      const data = await saveRecipe(payload);
      setSaved(true);
      setRecipeId(data.id);
      toast.success("Recipe saved successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Error saving recipe");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteRecipe(recipeId);
      setSaved(false);
      setRecipeId(null);
      toast.success("Recipe deleted!");
    } catch (error) {
      console.log(error);
      toast.error("Error deleting recipe");
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-3xl p-8 max-w-2xl w-full border border-green-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-extrabold text-gray-800">
          {recipe.title.replace(/\*\*/g, "")}
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className={`px-4 py-2 rounded-xl flex gap-2 items-center transition text-sm font-semibold ${
              saved
                ? "bg-gray-100 text-green-600 border border-green-200"
                : "bg-green-500 text-white hover:bg-green-600"
            }`}
          >
            {saved ? (
              <>
                <BookmarkCheck size={18} />
                Saved
              </>
            ) : (
              <>
                <Bookmark size={18} />
                {saving ? "Saving..." : "Save Recipe"}
              </>
            )}
          </button>

          {saved && (
            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded-xl flex gap-2 items-center transition text-sm font-semibold bg-red-50 text-red-500 border border-red-200 hover:bg-red-500 hover:text-white"
            >
              <Trash2 size={18} />
              Delete
            </button>
          )}
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-3 text-gray-800">Ingredients</h3>
      <ul className="grid grid-cols-2 gap-3 mb-8">
        {ingredients.map((item, index) => (
          <li
            key={index}
            className="bg-green-50 px-4 py-2 rounded-lg text-sm text-gray-700 border border-green-100"
          >
            {item.replace(/\*\*/g, "")}
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-semibold mb-3 text-gray-800">
        Cooking Steps
      </h3>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li
            key={index}
            className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100"
          >
            <span className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shrink-0">
              {index + 1}
            </span>
            <p className="text-gray-700 text-sm leading-relaxed">
              {step.replace(/\*\*/g, "")}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default RecipeCard;
