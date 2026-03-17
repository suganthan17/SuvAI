import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { generateRecipe } from "../services/api";
import { Player } from "@lottiefiles/react-lottie-player";
import { CookingPot } from "lucide-react";
import LoginPopup from "../components/LoginPopup";
import ContactPopup from "../components/ContactPopup";
import toast from "react-hot-toast";

const Generate = () => {
  const [dish, setDish] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored && stored !== "undefined") setUser(JSON.parse(stored));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast.success("Logged out successfully");
  };

  const handleGenerate = async () => {
    if (!dish) {
      toast.error("Please enter a dish or ingredients");
      return;
    }
    setLoading(true);
    setRecipe(null);
    try {
      const data = await generateRecipe(dish);
      setTimeout(() => {
        const text = data.recipe;
        const lines = text.split("\n");
        const title = (lines[0] || "Recipe").replace(/\*\*/g, "");
        const ingredients = lines
          .filter((line) => line.trim().startsWith("-"))
          .map((i) => i.replace("-", "").trim().replace(/\*\*/g, ""));
        const steps = lines
          .filter((line) => line.match(/^\d+\./))
          .map((s) =>
            s
              .replace(/^\d+\./, "")
              .trim()
              .replace(/\*\*/g, ""),
          );
        setRecipe({ title, ingredients, steps });
        setLoading(false);
        toast.success("Recipe generated!");
      }, 2000);
    } catch (error) {
      console.log(error);
      toast.error("Error generating recipe");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="flex items-center justify-between px-12 py-6">
        <Link to="/" className="flex items-center gap-2">
          <CookingPot size={28} className="text-green-600" strokeWidth={2.5} />
          <h1 className="text-xl font-bold">
            <span className="text-black">Suv</span>
            <span className="text-green-600">AI</span>
          </h1>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-gray-700 hover:text-green-600 font-medium text-sm"
          >
            Home
          </Link>
          <Link
            to="/generate"
            className="text-gray-700 hover:text-green-600 font-medium text-sm"
          >
            Generate
          </Link>
          <Link
            to="/saved"
            className="text-gray-700 hover:text-green-600 font-medium text-sm"
          >
            My Recipes
          </Link>
          <button
            onClick={() => setShowContact(true)}
            className="text-gray-700 hover:text-green-600 font-medium text-sm"
          >
            Contact
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {user ? (
            <div className="flex items-center gap-3">
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  title={user.name}
                  className="w-8 h-8 rounded-full border-2 border-green-500 object-cover shadow"
                />
              ) : (
                <div
                  title={user.name}
                  className="w-8 h-8 rounded-full border-2 border-green-500 bg-green-700 text-white flex items-center justify-center font-bold text-xs shadow"
                >
                  {user.name?.charAt(0).toUpperCase() ?? "U"}
                </div>
              )}
              <span className="text-sm font-semibold text-gray-700">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="bg-green-500 text-white px-5 py-2 rounded-full hover:bg-green-600 text-sm"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {!recipe && !loading && (
        <div className="flex flex-row items-center justify-between px-12 pt-6 gap-4">
          <div className="flex flex-col items-start flex-1 pt-10">
            <h1 className="text-5xl font-extrabold text-gray-800 mb-4 leading-tight">
              Cook Smarter <br />
              <span className="text-green-500">with AI</span>
            </h1>
            <p className="text-gray-500 max-w-md mb-10 text-base leading-relaxed">
              Tell{" "}
              <span className="font-semibold text-gray-700">
                Suv<span className="text-green-600">AI</span>
              </span>{" "}
              what ingredients you have and get a delicious recipe instantly.
            </p>

            <div className="bg-white shadow-xl rounded-2xl p-3 flex gap-3 border border-gray-200 w-full max-w-lg">
              <input
                type="text"
                placeholder="eg: chicken pasta, egg curry..."
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                className="px-5 py-3 flex-1 rounded-xl border-0 focus:outline-none text-gray-700 placeholder-gray-400 text-sm"
              />
              <button
                onClick={handleGenerate}
                className="bg-green-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-600 transition text-sm shrink-0"
              >
                Generate
              </button>
            </div>

            <div className="flex gap-3 mt-5 flex-wrap max-w-lg">
              {[
                "Egg Curry",
                "Pasta",
                "Fried Rice",
                "Salad",
                "Biryani",
                "Noodles",
                "Soup",
                "Pizza",
                "Tacos",
                "Sandwich",
                "Pancakes",
                "Stir Fry",
                "Dosa",
                "Idli",
                "Burger",
                "Roti",
                "Dal",
                "Paneer",
                "Upma",
                "Poha",
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => setDish(s)}
                  className="text-xs px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-500 hover:border-green-400 hover:text-green-600 transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center shrink-0">
            <Player
              autoplay
              loop
              src="/FoodChoice.json"
              style={{ height: "600px", width: "600px" }}
            />
          </div>
        </div>
      )}

      {(recipe || loading) && (
        <div className="flex flex-col items-center px-6 pt-10 pb-16">
          {loading && (
            <div className="flex flex-col items-center mt-8">
              <Player
                autoplay
                loop
                src="/loading.json"
                style={{ height: "250px", width: "250px" }}
              />
              <p className="text-gray-500 mt-3 text-sm">
                Cooking something delicious...
              </p>
            </div>
          )}

          {recipe && (
            <>
              <div className="flex items-center gap-4 mb-8 bg-white shadow-xl rounded-2xl p-3 border border-gray-200 w-full max-w-lg">
                <input
                  type="text"
                  placeholder="eg: chicken pasta"
                  value={dish}
                  onChange={(e) => setDish(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                  className="px-5 py-3 flex-1 rounded-xl border-0 focus:outline-none text-gray-700 text-sm"
                />
                <button
                  onClick={handleGenerate}
                  className="bg-green-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-600 transition text-sm shrink-0"
                >
                  Generate
                </button>
              </div>

              <div className="w-full flex justify-center">
                <RecipeCard recipe={recipe} />
              </div>
            </>
          )}
        </div>
      )}

      <LoginPopup
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        setUser={setUser}
      />
      <ContactPopup
        isOpen={showContact}
        onClose={() => setShowContact(false)}
      />
    </div>
  );
};

export default Generate;
