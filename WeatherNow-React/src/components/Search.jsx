import { useState } from 'react';
import './Search.css';

function Search({ setCity }) {
  const [inputCity, setInputCity] = useState('');

  function handleSearch() {
    const trimmedCity = inputCity.trim();

    if (trimmedCity) {
      setCity(trimmedCity);
      setInputCity('');
    }
  }

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter city name..."
        value={inputCity}
        onChange={(e) => setInputCity(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default Search;