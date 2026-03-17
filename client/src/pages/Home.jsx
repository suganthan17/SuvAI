import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Player } from "@lottiefiles/react-lottie-player";
import { CookingPot } from "lucide-react";
import LoginPopup from "../components/LoginPopup";
import ContactPopup from "../components/ContactPopup";
import toast from "react-hot-toast";

const Home = () => {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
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

  return (
    <div className="w-full overflow-hidden">
      <section className="w-full min-h-screen flex flex-col lg:flex-row relative overflow-visible bg-white">
        <div className="w-full lg:w-[48%] flex flex-col justify-center px-6 sm:px-10 lg:px-20 pt-24 pb-48 lg:py-16 z-10">
          <Link
            to="/"
            className="absolute top-6 left-8 sm:left-12 flex items-center gap-2 z-20"
          >
            <CookingPot
              size={34}
              className="text-green-600"
              strokeWidth={2.5}
            />
            <span className="text-lg sm:text-xl font-bold">
              <span className="text-black">Suv</span>
              <span className="text-green-600 text-2xl">AI</span>
            </span>
          </Link>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-black leading-tight">
            Cook Smarter
          </h1>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-black leading-tight">
            with <span className="text-green-600">SuvAI</span>
          </h1>

          <p className="mt-4 text-gray-500 text-sm sm:text-base lg:text-lg leading-relaxed max-w-sm">
            Enter any dish or ingredients and let AI generate delicious recipes
            step by step.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate("/generate")}
              className="bg-green-500 text-white px-7 py-3 rounded-full font-semibold hover:bg-green-600 transition text-sm sm:text-base"
            >
              Generate Recipe
            </button>
            <button
              onClick={() => navigate("/saved")}
              className="border-2 border-green-500 text-green-600 px-7 py-3 rounded-full font-semibold hover:bg-green-50 transition text-sm sm:text-base"
            >
              My Recipes
            </button>
          </div>

          <div className="absolute bottom-[-90px] left-6 sm:left-10 lg:left-20 flex gap-10">
            <div className="w-52 h-52 bg-white rounded-t-full border border-green-100 shadow-xl flex items-center justify-center hover:scale-105 transition">
              <img
                src="/food1.jpg"
                alt="food"
                className="w-40 h-40 object-cover rounded-full"
              />
            </div>
            <div className="w-52 h-52 bg-white rounded-t-full border border-green-100 shadow-xl flex items-center justify-center hover:scale-105 transition">
              <img
                src="/food2.jpg"
                alt="food"
                className="w-40 h-40 object-cover rounded-full"
              />
            </div>
          </div>
        </div>

        <svg
          className="hidden lg:block absolute top-0 left-0 w-full h-full z-0"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M 48,0 L 100,0 L 100,100 L 80,100 Q 48,100 48,68 L 48,0 Z"
            fill="#4ade80"
          />
        </svg>

        <div
          className="lg:hidden absolute top-0 left-0 w-full h-full z-0"
          style={{
            backgroundColor: "#4ade80",
            clipPath: "ellipse(100% 45% at 50% 0%)",
          }}
        />

        <div className="w-full lg:w-[52%] lg:absolute lg:top-0 lg:right-0 lg:h-full flex flex-col z-10">
          <div className="hidden lg:flex items-center justify-between px-10 pt-7">
            <div className="flex items-center gap-7">
              <Link to="/" className="text-white font-medium hover:underline">
                Home
              </Link>
              <Link
                to="/generate"
                className="text-white font-medium hover:underline"
              >
                Generate
              </Link>
              <Link
                to="/saved"
                className="text-white font-medium hover:underline"
              >
                My Recipes
              </Link>
              <button
                onClick={() => setShowContact(true)}
                className="text-white font-medium hover:underline text-md"
              >
                Contact
              </button>
            </div>

            <div className="w-px h-6 bg-white opacity-60 mx-4" />

            {user ? (
              <div className="flex items-center gap-3">
                {user.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name}
                    title={user.name}
                    className="w-9 h-9 rounded-full border-2 border-white object-cover shadow"
                  />
                ) : (
                  <div
                    title={user.name}
                    className="w-9 h-9 rounded-full border-2 border-white bg-green-700 text-white flex items-center justify-center font-bold text-sm shadow"
                  >
                    {user.name?.charAt(0).toUpperCase() ?? "U"}
                  </div>
                )}
                <span className="text-white font-medium">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-white text-green-700 font-semibold px-6 py-2 rounded-full hover:bg-green-50 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="bg-white text-green-700 font-semibold px-8 py-2 rounded-full hover:bg-green-50 transition"
              >
                Login
              </button>
            )}
          </div>

          <div
            className="flex items-center justify-center lg:justify-start lg:pl-20 lg:flex-1"
            style={{ marginBottom: "200px" }}
          >
            <Player
              autoplay
              loop
              src="/cooking.json"
              style={{
                height: "clamp(240px, 40vw, 500px)",
                width: "clamp(240px, 40vw, 500px)",
              }}
            />
          </div>
        </div>

        <div className="lg:hidden absolute top-4 right-4 z-20 flex items-center gap-2">
          {user ? (
            <>
              <button
                onClick={handleLogout}
                className="bg-white text-green-700 font-semibold px-4 py-2 rounded-full text-sm shadow hover:bg-green-50 transition"
              >
                Logout
              </button>
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border-2 border-white object-cover shadow"
                />
              ) : (
                <div className="w-8 h-8 rounded-full border-2 border-white bg-green-700 text-white flex items-center justify-center font-bold text-xs shadow">
                  {user.name?.charAt(0).toUpperCase() ?? "U"}
                </div>
              )}
            </>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="bg-white text-green-700 font-semibold px-4 py-2 rounded-full text-sm shadow hover:bg-green-50 transition"
            >
              Login
            </button>
          )}
        </div>
      </section>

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

export default Home;
