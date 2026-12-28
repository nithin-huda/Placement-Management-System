import "./Student.css";
import { FaSearch, FaSyncAlt } from "react-icons/fa";

function StudentSearch({ search, setSearch }) {
  return (
    <div className="student-search">

      <div className="search-container">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search by Student Name or USN..."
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

export default StudentSearch;