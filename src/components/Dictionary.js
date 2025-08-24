import React, { useState } from 'react';

export default function Dictionary() {
  // Initialize dictionary state with the required words
  const [dictionaryWords] = useState([
    { word: "React", meaning: "A JavaScript library for building user interfaces." },
    { word: "Component", meaning: "A reusable building block in React." },
    { word: "State", meaning: "An object that stores data for a component." }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [result, setResult] = useState(null);

  // Handle search button click
  const handleSearch = () => {
    const found = dictionaryWords.find(entry =>
      entry.word.toLowerCase() === searchTerm.trim().toLowerCase()
    );
    setResult(found ? found.meaning : "Word not found in the dictionary.");
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      {/* Search input field */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Enter a word"
        style={{ padding: '8px', fontSize: '16px', marginRight: '10px' }}
      />

      {/* Search button */}
      <button
        onClick={handleSearch}
        style={{ padding: '8px 16px', fontSize: '16px' }}
      >
        Search
      </button>

      {/* Result display */}
      <div style={{ marginTop: '20px' }}>
        {result && result === "Word not found in the dictionary." ? (
          <p>{result}</p>
        ) : result ? (
          <>
            <h3>Definition:</h3>
            <p>{result}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}