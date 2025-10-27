import React, { useState } from "react";

export default function JsonInput({ onVisualize }) {
  const [jsonText, setJsonText] = useState(`{
  "user": {
    "id": 123,
    "name": "Alice",
    "address": {
      "city": "Wonderland",
      "zip": "12345"
    },
    "items": [
      { "id": 1, "name": "apple" },
      { "id": 2, "name": "banana" }
    ]
  }
}`);
  const [error, setError] = useState("");

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setError("");
      onVisualize(parsed);
    } catch (e) {
      setError("Invalid JSON: " + e.message);
    }
  };

  const handleClear = () => {
    setJsonText("");
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <label className="block mb-2 font-medium">JSON Input</label>
      <textarea
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        className="w-full h-36 p-3 border rounded-md font-mono text-sm"
        placeholder='Paste JSON here...'
      />
      {error && <div className="text-red-500 mt-2">{error}</div>}
      <div className="mt-3 flex gap-2">
        <button onClick={handleVisualize} className="px-4 py-2 bg-blue-600 text-white rounded-md">Visualize</button>
        <button onClick={handleClear} className="px-4 py-2 bg-gray-200 rounded-md">Clear</button>
      </div>
    </div>
  );
}