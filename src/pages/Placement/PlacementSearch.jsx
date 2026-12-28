import { FaSearch, FaSyncAlt } from "react-icons/fa";

function PlacementSearch({
  search,
  setSearch,
  handleRefresh,
}) {
  return (
    <div className="search-card">

      <div className="search-container">

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search by Company or Job Role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <button
          className="refresh-btn"
          onClick={handleRefresh}
        >
          <FaSyncAlt />
          Refresh
        </button>

      </div>

    </div>
  );
}

export default PlacementSearch;