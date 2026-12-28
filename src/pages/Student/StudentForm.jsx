import "./Student.css";

function StudentForm({
  student,
  setStudent,
  saveStudent,
  clearForm,
}) {

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="student-form">

      <div className="form-grid">

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="usn"
          placeholder="USN"
          value={student.usn}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phoneNo"
          placeholder="Phone Number"
          value={student.phoneNo}
          onChange={handleChange}
        />

        <input
          type="text"
          name="collegeName"
          placeholder="College Name"
          value={student.collegeName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
        />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={student.year}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.01"
          name="cgpa"
          placeholder="CGPA"
          value={student.cgpa}
          onChange={handleChange}
        />

        <select
          name="placementStatus"
          value={student.placementStatus}
          onChange={handleChange}
        >
          <option value="">Placement Status</option>
          <option value="Placed">Placed</option>
          <option value="Not Placed">Not Placed</option>
          <option value="In Process">In Process</option>
        </select>

      </div>

      <div className="button-group">

        <button
          className="save-btn"
          onClick={saveStudent}
        >
          {student.sid ? "Update Student" : "Save Student"}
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

export default StudentForm;