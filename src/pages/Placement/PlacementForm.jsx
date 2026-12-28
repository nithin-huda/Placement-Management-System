import {
  FaPlus,
  FaEdit,
  FaSyncAlt,
} from "react-icons/fa";

function PlacementForm({
  placement,
  handleChange,
  handleSave,
  handleClear,
}) {
  return (
    <div className="placement-card">

      <h2>Add / Update Placement</h2>

      <div className="placement-form">

        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={placement.companyName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="jobRole"
          placeholder="Job Role"
          value={placement.jobRole}
          onChange={handleChange}
        />

        <input
          type="text"
          name="packageOffered"
          placeholder="Package Offered"
          value={placement.packageOffered}
          onChange={handleChange}
        />

        <input
          type="date"
          name="driveDate"
          value={placement.driveDate}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={placement.location}
          onChange={handleChange}
        />

        <input
          type="text"
          name="eligibility"
          placeholder="Eligibility"
          value={placement.eligibility}
          onChange={handleChange}
        />

        <input
          type="number"
          name="vacancies"
          placeholder="Vacancies"
          value={placement.vacancies}
          onChange={handleChange}
        />

        <select
          name="status"
          value={placement.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
          <option value="Completed">Completed</option>
        </select>

      </div>

      <div className="button-group">

        <button
          type="button"
          className="save-btn"
          onClick={handleSave}
        >
          <FaPlus /> Save
        </button>

        <button
          type="button"
          className="update-btn"
          onClick={handleSave}
        >
          <FaEdit /> Update
        </button>

        <button
          type="button"
          className="clear-btn"
          onClick={handleClear}
        >
          <FaSyncAlt /> Clear
        </button>

      </div>

    </div>
  );
}

export default PlacementForm;