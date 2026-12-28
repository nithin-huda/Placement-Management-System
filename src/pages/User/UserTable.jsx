import { FaEdit, FaTrash } from "react-icons/fa";

function UserTable({
  users,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="table-card">

      <h2>User List</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {users.length === 0 ? (

            <tr>
              <td colSpan="5">
                No User Records Found
              </td>
            </tr>

          ) : (

            users.map((user) => (

              <tr key={user.id}>

                <td>{user.id}</td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>{user.designation}</td>

                <td>

                  <button
                    className="table-edit"
                    onClick={() => handleEdit(user)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="table-delete"
                    onClick={() => handleDelete(user.id)}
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

export default UserTable;