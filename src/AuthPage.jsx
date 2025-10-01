import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SlidingAuth() {
  const [mode, setMode] = useState("login");

  const swap = () => setMode((m) => (m === "login" ? "register" : "login"));

  useEffect;

  const leftVariants = {
    login: { x: 0, opacity: 1 },
    register: { x: "100%", opacity: 1 },
  };
  const rightVariants = {
    login: { x: 0, opacity: 1 },
    register: { x: "-100%", opacity: 1 },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#8b61d9] to-[#6f5ce8] p-6">
      <div className="relative w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden">
        {/* Card: two halves (left = image + message, right = form) */}
        <div className="bg-[url('/login-box.png')] bg-center bg-top relative flex w-full h-[500px]">
          <div className="absolute inset-0 bg-black/30"></div>
          {/* Left / Right content (forms) - both present, we slide them with framer-motion */}
          <motion.div
            className="w-1/2 bg-white/0 flex items-center justify-center"
            variants={leftVariants}
            animate={mode}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            style={{ position: "absolute", left: 0, top: 0, height: "100%" }}
          >
            {/* LEFT: Decorative IMAGE + message (this is the image side in the screenshots) */}
            <div className="w-full h-full relative overflow-hidden">
              {/* animated background image (only show on login) */}
              <AnimatePresence mode="wait">
                {mode === "login" && (
                  <motion.img
                    key="bg-img"
                    src="/login-box.png"
                    alt="Meditation"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 w-full h-full object-cover z-0 brightness-75"
                  />
                )}
              </AnimatePresence>

              {/* overlay + content - positioned above the image */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center text-white p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h2 className="text-5xl drop-shadow-lg">
                      {mode === "login"
                        ? "Pause, Breathe, Begin"
                        : "Back to Peace"}
                    </h2>
                    <p className="mt-4 text-sm opacity-90">
                      {mode === "login" ? (
                        <>
                          you don't have an account yet, <br /> join us and
                          start your journey.
                        </>
                      ) : (
                        <>
                          you already have an account? <br /> Dive back in.
                        </>
                      )}
                    </p>
                    <button
                      onClick={() => {
                        swap();
                        // if you want to log the new mode, use useEffect to watch `mode`
                      }}
                      className="mt-8 border border-white/70 rounded-full px-6 py-2 text-white/95 hover:bg-white/10 transition"
                    >
                      {mode === "login" ? "Register" : "Login"}
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="w-1/2 bg-white flex items-center justify-center p-12"
            variants={rightVariants}
            animate={mode}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            style={{ position: "absolute", right: 0, top: 0, height: "100%" }}
          >
            {/* RIGHT: Form side (white card area) */}
            <div className="w-full max-w-md">
              <AnimatePresence mode="wait">
                {mode === "register" ? (
                  <motion.div
                    key="register"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="bg-white rounded-xl p-6"
                  >
                    <h3 className="text-4xl text-[#6f5ce8] text-center mb-6">
                      Register Here
                    </h3>

                    <form className="space-y-4">
                      <input
                        className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none"
                        placeholder="Name"
                      />
                      <input
                        className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none"
                        placeholder="Email"
                      />
                      <input
                        className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none"
                        placeholder="Password"
                      />

                      <div className="flex items-center gap-4 mt-4">
                        <button
                          type="button"
                          className="ml-auto inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-br from-[#7e69f0] to-[#6f5ce8] text-white shadow"
                          onClick={() => alert("register submit")}
                        >
                          Register
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="bg-white rounded-xl p-6"
                  >
                    <h3 className="text-4xl text-[#6f5ce8] text-center mb-6">
                      Login Here
                    </h3>

                    <form className="space-y-4">
                      <input
                        className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none"
                        placeholder="Email"
                      />
                      <input
                        className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none"
                        placeholder="Password"
                      />

                      <div className="flex items-center gap-4 mt-4">
                        <button
                          type="button"
                          className="ml-auto inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-br from-[#7e69f0] to-[#6f5ce8] text-white shadow"
                          onClick={() => alert("login submit")}
                        >
                          Login
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Rounded white card mask to make the center appear like a single card (visual polish) */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
