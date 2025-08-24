import React, { useState } from 'react';

export default function XDictionary() {
  const dictionary = [
    { word: "React", meaning: "A JavaScript library for building user interfaces." },
    { word: "Component", meaning: "A reusable building block in React." },
    { word: "State", meaning: "An object that stores data for a component." }
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [result, setResult] = useState('');

  const handleSearch = () => {
    const found = dictionary.find(entry =>
      entry.word.toLowerCase() === searchTerm.trim().toLowerCase()
    );
    setResult(found ? found.meaning : "Word not found in the dictionary.");
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Dictionary App</h1>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Enter a word"
        style={{ padding: '8px', fontSize: '16px', marginRight: '10px' }}
      />

      <button
        onClick={handleSearch}
        style={{ padding: '8px 16px', fontSize: '16px' }}
      >
        Search
      </button>

      <div style={{ marginTop: '20px' }}>
        <h3>Definition:</h3>
        {result ? <p>{result}</p> : <p></p>}
      </div>
    </div>
  );
}