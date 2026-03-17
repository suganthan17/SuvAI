import React, { useState, useEffect } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import { CookingPot } from "lucide-react";

const PageLoader = ({ children }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 mb-4">
          <CookingPot size={38} className="text-green-600" strokeWidth={2.5} />
          <span className="text-4xl font-bold">
            <span className="text-black">Suv</span>
            <span className="text-green-600">AI</span>
          </span>
        </div>
        <Player
          autoplay
          loop
          src="/loading.json"
          style={{ height: "380px", width: "380px" }}
        />
        <p className="text-gray-400 text-base mt-2">Preparing your experience...</p>
      </div>
    );
  }

  return children;
};

export default PageLoader;