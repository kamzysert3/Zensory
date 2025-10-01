import { useState } from "react";
import { ChevronDown, User, User2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const [lang, setLang] = useState("EN");

  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-screen bg-gradient-to-bl from-[#8A75FF] to-[#9a68f1] flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 md:px-16 py-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-white rounded-full shadow">
            <img src="zensory-1.png" alt="Logo" className="w-10 h-10" />
          </div>
        </div>

        <div className="flex gap-20">
          {/* Links */}
          <nav className="hidden md:flex space-x-10 text-white font-medium">
            <a href="#meditations" className="hover:underline">
              Guided Meditations
            </a>
            <a href="#sleep" className="hover:underline">
              Sleep Support
            </a>
            <a href="#history" className="hover:underline">
              History
            </a>
          </nav>

          {/* Language/User */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
              <span className="text-black font-bold cursor-pointer" onClick={() => {navigate("/auth")}}>
                <User2 />
              </span>
            </div>
            <div className="relative">
              <button className="flex items-center bg-white text-black px-3 py-1 rounded-full text-sm">
                {lang}
                <ChevronDown className="ml-1 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col md:flex-row flex-1 p-8 text-white relative overflow-hidden">
        <div className="flex-1 max-w-md z-20 px-8">
          <h1 className="text-4xl md:text-5xl font-light leading-tight mb-8">
            Find your peace
            <br />
            through mindful
            <br />
            moments
          </h1>
          <p
            className="text-base text-white/90 leading-relaxed"
            style={{ fontStyle: "italic" }}
          >
            Embrace a holistic approach to well-being with
            <br />
            <span className="font-semibold">Zensory</span>, where mind, body and
            soul harmonise
          </p>
        </div>

        <div className="absolute right-0 top-0 transform translate-x-1/2 -translate-y-20 scale-70">
          <img
            src="/union.png"
            alt="Shape Illustration"
            className="w-full h-full"
          />
        </div>

        {/* Hero Image */}
        <div className="absolute inset-0 flex-1 flex justify-center mt-10 md:mt-0">
          <img
            src="/yoga4-1.png"
            alt="Yoga Pose"
            className="max-w-xs max-h-96 md:max-w-3xl transform translate-x-6 translate-y-10 scale-120 object-contain"
          />
        </div>
      </main>
    </div>
  );
}
