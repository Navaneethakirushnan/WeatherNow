
import { useState } from 'react';
import './Search.css';

function Search({ setCity, favourites, addFavourite, removeFavourite }) {
  const [inputCity, setInputCity] = useState('');

  function handleSearch() {
    const trimmedCity = inputCity.trim();

    if (trimmedCity) {
      setCity(trimmedCity);
      setInputCity('');
    }
  }

  function handleAddFavourite() {
    const trimmedCity = inputCity.trim();

    if (trimmedCity) {
      addFavourite(trimmedCity);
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

      <button
        className="favourite-add-button"
        onClick={handleAddFavourite}
        disabled={!inputCity.trim()}
        title="Add city to favourites"
      >
        ★ Add Favourite
      </button>

      {favourites && favourites.length > 0 && (
        <div className="favourites-list">
          <span className="favourites-label">FAVOURITE CITIES</span>

          <div className="favourite-city-items">
            {favourites.map((favourite) => (
              <div className="favourite-city" key={favourite}>
                <button
                  className="favourite-city-name"
                  onClick={() => setCity(favourite)}
                >
                  {favourite}
                </button>

                <button
                  className="favourite-remove-button"
                  onClick={() => removeFavourite(favourite)}
                  title={`Remove ${favourite}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
