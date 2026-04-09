function SearchBar({ query, setQuery, onSearch, loading }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form className="row g-2" onSubmit={handleSubmit}>
      <div className="col-md-9">
        <input
          className="form-control form-control-lg"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a recipe topic, such as chicken, pasta, or soup"
        />
      </div>
      <div className="col-md-3 d-grid">
        <button className="btn btn-primary btn-lg" disabled={loading} type="submit">
          {loading ? 'Searching...' : 'Search Recipes'}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
