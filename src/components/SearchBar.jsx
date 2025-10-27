import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return onSearch(query);
    onSearch(query.trim());
  };

  return (
    <div className="flex gap-2 items-center">
      <input
        className="flex-1 p-2 border rounded-md"
        placeholder='Search by JSON path (e.g. $.user.address.city or items[0].name)'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
      />
      <button onClick={handleSearch} className="px-4 py-2 bg-green-600 text-white rounded-md">Search</button>
    </div>
  );
}