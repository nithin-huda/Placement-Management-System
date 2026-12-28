import "./Certificate.css";
import { FaSearch, FaSyncAlt } from "react-icons/fa";

function CertificateSearch({
  search,
  setSearch,
  handleRefresh,
}) {
  return (
    <div className="certificate-search">

      <div className="search-container">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search by Student Name or Certificate Name..."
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
  );
}

export default CertificateSearch;