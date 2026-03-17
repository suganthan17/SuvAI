import React from "react";
import { X, CookingPot } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";

const LoginPopup = ({ isOpen, onClose, setUser }) => {
  if (!isOpen) return null;

  const handleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/auth/google-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: credentialResponse.credential }),
      });
      const data = await res.json();
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      onClose();
      toast.success(`Welcome, ${data.user.name}!`);
    } catch (error) {
      toast.error("Login failed. Please try again.", error);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="relative bg-white w-[380px] p-8 rounded-2xl shadow-2xl">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black"
        >
          <X size={22} />
        </button>

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <CookingPot size={28} className="text-green-600" />

          <span className="text-xl font-bold">
            <span className="text-black">Suv</span>
            <span className="text-green-600">AI</span>
          </span>
        </div>

        <h2 className="text-xl font-semibold text-center text-gray-800 mb-2">
          Login to SuvAI
        </h2>

        <p className="text-center text-gray-500 text-sm mb-6">
          Save recipes and access your cooking history
        </p>

        {/* Google Login */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => console.log("Login Failed")}
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
