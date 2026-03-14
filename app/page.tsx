"use client";

import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExplain = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic to continue.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();
      setExplanation(data.explanation);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200 p-6">
      <div className="grid md:grid-cols-2 gap-10 bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-10 max-w-5xl w-full border border-white/40">

        {/* LEFT SECTION */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            AI Study Topic Explainer
          </h1>

          <input
            type="text"
            placeholder="Enter a topic (e.g., Photosynthesis)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={handleExplain}
            className="mt-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white py-3 rounded-xl font-semibold shadow-md transition"
          >
            Explain Topic
          </button>

          {loading && (
            <p className="mt-4 text-indigo-600 font-medium">
              Generating explanation...
            </p>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-inner flex flex-col justify-center">
          <h2 className="font-semibold text-gray-700 text-lg mb-3">
            Explanation
          </h2>

          {explanation ? (
            <p className="text-gray-600 leading-relaxed">{explanation}</p>
          ) : (
            <p className="text-gray-400">
              Your explanation will appear here after you click "Explain Topic".
            </p>
          )}
        </div>

      </div>
    </main>
  );
}