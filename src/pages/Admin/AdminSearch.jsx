import { FaSearch, FaSyncAlt, FaTimes } from "react-icons/fa";

function AdminSearch({ search, setSearch, handleRefresh }) {
  const clearSearch = () => {
    setSearch("");
  };

  return (
    <div className="search-section">

      <input
        type="text"
        placeholder="Search Admin by Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="search-btn">
        <FaSearch /> Search
      </button>

      <button
        className="refresh-btn"
        onClick={handleRefresh}
      >
        <FaSyncAlt /> Refresh
      </button>

      <button
        className="clear-btn"
        onClick={clearSearch}
      >
        <FaTimes /> Clear
      </button>

    </div>
  );
}

export default AdminSearch;