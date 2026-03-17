import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyRecipes } from "../services/api";
import LoginPopup from "../components/LoginPopup";
import { CookingPot, ChevronRight, ArrowLeft } from "lucide-react";
import ContactPopup from "../components/ContactPopup";
import { Player } from "@lottiefiles/react-lottie-player";
import toast from "react-hot-toast";

const SavedRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored || stored === "undefined") {
      setShowLogin(true);
      setLoading(false);
      return;
    }
    const parsedUser = JSON.parse(stored);
    setUser(parsedUser);

    const fetchRecipes = async () => {
      try {
        const data = await getMyRecipes(parsedUser.google_id);
        setRecipes(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast.success("Logged out successfully");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center">
        <Player
          autoplay
          loop
          src="/kfc.json"
          style={{ height: "100vh", width: "100vw", opacity: 0.25 }}
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between px-12 py-6">
          <Link to="/" className="flex items-center gap-2">
            <CookingPot
              size={28}
              className="text-green-600"
              strokeWidth={2.5}
            />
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

        {!selected ? (
          <div className="flex flex-col items-center px-12 pt-10 pb-16">
            <div className="w-full max-w-2xl">
              <h1 className="text-4xl font-extrabold text-gray-800 mb-2 text-center">
                My Saved Recipes
              </h1>
              <p className="text-gray-500 mb-10 text-center">
                All your saved recipes from{" "}
                <span className="font-semibold">
                  Suv<span className="text-green-600">AI</span>
                </span>{" "}
                in one place.
              </p>

              {loading && (
                <p className="text-gray-400 mt-20 text-center">
                  Loading recipes...
                </p>
              )}

              {!loading && recipes.length === 0 && (
                <div className="mt-20 flex flex-col items-center gap-4">
                  <p className="text-gray-400 text-lg text-center">
                    No saved recipes yet.
                  </p>
                  <Link
                    to="/generate"
                    className="bg-green-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition"
                  >
                    Generate a Recipe
                  </Link>
                </div>
              )}

              <div className="flex flex-col gap-3">
                {recipes.map((recipe, index) => (
                  <button
                    key={index}
                    onClick={() => setSelected(recipe)}
                    className="w-full flex items-center justify-between bg-white/80 backdrop-blur-sm border border-gray-300 rounded-2xl px-6 py-4 shadow-sm hover:shadow-md hover:border-green-400 transition text-left group"
                  >
                    <div>
                      <p className="text-gray-800 font-semibold group-hover:text-green-600 transition">
                        {recipe.title.replace(/\*\*/g, "")}
                      </p>
                      <p className="text-gray-400 text-sm mt-1">
                        {recipe.ingredients?.length} ingredients ·{" "}
                        {recipe.instructions?.length} steps
                      </p>
                    </div>
                    <ChevronRight
                      size={20}
                      className="text-gray-400 group-hover:text-green-500 transition"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center px-12 pt-10 pb-16">
            <div className="w-full max-w-2xl">
              <button
                onClick={() => setSelected(null)}
                className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium mb-8 transition"
              >
                <ArrowLeft size={18} />
                Back to My Recipes
              </button>

              <h1 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
                {selected.title.replace(/\*\*/g, "")}
              </h1>

              <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-green-100 shadow-xl p-8 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Ingredients
                </h2>
                <ul className="grid grid-cols-2 gap-3">
                  {selected.ingredients?.map((item, i) => (
                    <li
                      key={i}
                      className="bg-green-50 border border-green-100 px-4 py-2 rounded-lg text-sm text-gray-700"
                    >
                      {item.replace(/\*\*/g, "")}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-green-100 shadow-xl p-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Cooking Steps
                </h2>
                <ol className="space-y-4">
                  {selected.instructions?.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100"
                    >
                      <span className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {step.replace(/\*\*/g, "")}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>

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

export default SavedRecipes;
