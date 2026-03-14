"use client";

import { useState } from "react";

export default function TopicInput({ onExplain }: any) {
  const [topic, setTopic] = useState("");

  const handleClick = () => {
    onExplain(topic);
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Enter a study topic..."
        className="border p-3 rounded"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <button
        onClick={handleClick}
        className="bg-blue-500 text-white p-3 rounded"
      >
        Explain Topic
      </button>
    </div>
  );
}