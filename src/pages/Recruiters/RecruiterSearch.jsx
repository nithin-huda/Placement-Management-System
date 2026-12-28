import { useState, useEffect } from "react";

function RecruiterSearch({ recruiters, onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const filteredRecruiters = recruiters.filter((recruiter) => {
      const term = searchTerm.toLowerCase();

      return (
        recruiter.companyName?.toLowerCase().includes(term) ||
        recruiter.hrName?.toLowerCase().includes(term) ||
        recruiter.email?.toLowerCase().includes(term) ||
        recruiter.industry?.toLowerCase().includes(term)
      );
    });

    onSearch(filteredRecruiters);
  }, [searchTerm, recruiters, onSearch]);

  return (
    <div className="recruiter-search">
      <input
        type="text"
        placeholder="Search by Company, HR, Email or Industry..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default RecruiterSearch;