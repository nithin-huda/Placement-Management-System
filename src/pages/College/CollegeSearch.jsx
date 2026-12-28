import "./College.css";
import { FaSearch, FaSyncAlt } from "react-icons/fa";

function CollegeSearch({ search, setSearch }) {
  return (
    <div className="college-search">

      <div className="search-container">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search by College Name or College Code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <button
        className="refresh-btn"
        onClick={() => setSearch("")}
      >
        <FaSyncAlt />
        Refresh
      </button>

    </div>
  );
}

export default CollegeSearch;