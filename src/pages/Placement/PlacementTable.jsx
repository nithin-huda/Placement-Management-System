import { FaEdit, FaTrash } from "react-icons/fa";

function PlacementTable({
  placements,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="table-card">

      <h2>Placement List</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Job Role</th>
            <th>Package</th>
            <th>Drive Date</th>
            <th>Location</th>
            <th>Eligibility</th>
            <th>Vacancies</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {placements.length === 0 ? (

            <tr>
              <td colSpan="10">
                No Placement Records Found
              </td>
            </tr>

          ) : (

            placements.map((placement) => (

              <tr key={placement.id}>

                <td>{placement.id}</td>
                <td>{placement.companyName}</td>
                <td>{placement.jobRole}</td>
                <td>{placement.packageOffered}</td>
                <td>{placement.driveDate}</td>
                <td>{placement.location}</td>
                <td>{placement.eligibility}</td>
                <td>{placement.vacancies}</td>
                <td>{placement.status}</td>

                <td>

                  <button
                    className="table-edit"
                    onClick={() => handleEdit(placement)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="table-delete"
                    onClick={() => handleDelete(placement.id)}
                  >
                    <FaTrash />
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default PlacementTable;