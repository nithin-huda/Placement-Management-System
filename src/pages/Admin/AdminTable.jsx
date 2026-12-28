import { FaEdit, FaTrash } from "react-icons/fa";

function AdminTable({ admins, handleEdit, handleDelete }) {
  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Role</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {admins.length > 0 ? (
          admins.map((admin) => (
            <tr key={admin.id}>
              <td>{admin.id}</td>
              <td>{admin.name}</td>
              <td>{admin.username}</td>
              <td>{admin.email}</td>
              <td>{admin.phone}</td>
              <td>{admin.role}</td>
              <td>{admin.status}</td>
              <td>
                <button onClick={() => handleEdit(admin)}>
                  <FaEdit />
                </button>

                <button onClick={() => handleDelete(admin.id)}>
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="8">No Admin Records Found</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default AdminTable;