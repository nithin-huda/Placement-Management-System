import "./College.css";

function CollegeForm({
  college,
  setCollege,
  saveCollege,
  clearForm,
}) {

  const handleChange = (e) => {
    setCollege({
      ...college,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="college-form">

      <div className="form-grid">

        <input
          type="text"
          name="collegeName"
          placeholder="College Name"
          value={college.collegeName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="collegeCode"
          placeholder="College Code"
          value={college.collegeCode}
          onChange={handleChange}
        />

        <input
          type="text"
          name="university"
          placeholder="University"
          value={college.university}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={college.location}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={college.city}
          onChange={handleChange}
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={college.state}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phoneNo"
          placeholder="Phone Number"
          value={college.phoneNo}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="College Email"
          value={college.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="website"
          placeholder="Website"
          value={college.website}
          onChange={handleChange}
        />

      </div>

      <div className="button-group">

        <button
          className="save-btn"
          onClick={saveCollege}
        >
          {college.id ? "Update College" : "Save College"}
        </button>

        <button
          className="clear-btn"
          onClick={clearForm}
        >
          Clear
        </button>

      </div>

    </div>
  );
}

export default CollegeForm;