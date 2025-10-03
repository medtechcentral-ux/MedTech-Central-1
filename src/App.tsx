import React from "react";
import { motion } from "framer-motion";

const categories = ["Fitness", "Sleep", "Recovery", "Diagnostics", "Wellness", "Performance"];

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-white to-blue-50">
      <header className="sticky top-0 bg-white shadow-md p-4 flex justify-between items-center z-50">
        <h1 className="text-2xl font-bold text-green-600">MedTech Central</h1>
        <nav className="space-x-4">
          {categories.map(cat => (
            <a key={cat} href="#" className="text-blue-600 hover:underline">{cat}</a>
          ))}
        </nav>
      </header>

      <main className="p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">Explore the Future of Medical Technology</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(cat => (
            <motion.div
              key={cat}
              className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-xl font-semibold text-green-700">{cat}</h3>
              <p className="text-sm text-gray-600 mt-2">Discover top products in {cat} technology.</p>
              <button className="mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white">View Products</button>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Floating icons background */}
      <motion.div
        className="absolute top-20 left-10 text-6xl opacity-20"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      >
        💻
      </motion.div>
      <motion.div
        className="absolute top-40 right-10 text-6xl opacity-20"
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      >
        🧬
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-1/2 text-6xl opacity-20"
        animate={{ y: [0, 25, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      >
        🩺
      </motion.div>
    </div>
  );
}
