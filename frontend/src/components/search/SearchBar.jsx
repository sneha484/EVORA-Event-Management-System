import "../../styles/SearchBar.css";

function SearchBar({ search, setSearch }) {
  return (
    <section className="search-section">

      <div className="search-box">

        <input
          type="text"
          placeholder="🔍 Search Event Category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="text"
          placeholder="📍 Location"
        />

        <input type="date" />

        <button>Search</button>

      </div>

    </section>
  );
}

export default SearchBar;