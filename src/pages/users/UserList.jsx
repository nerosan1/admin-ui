import { useEffect, useState } from "react";
import { userApi } from "../../api/userApi";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const loadUsers = () => {
    userApi.getUsers().then(res => {
      setUsers(res.data.data.items);
    });
  };

  useEffect(loadUsers, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users</h1>

      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="border-b">
            <th className="p-2">Email</th>
            <th className="p-2">Role</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border-b text-center">
              <td className="p-2">{u.email}</td>
              <td className="p-2">{u.role}</td>
              <td className="p-2 space-x-2">
                <button
                  className="px-2 py-1 bg-blue-500 text-white rounded"
                  onClick={() =>
                    userApi.assignRole(u.id, "ADMIN").then(loadUsers)
                  }
                >
                  Make Admin
                </button>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() =>
                    userApi.deleteUser(u.id).then(loadUsers)
                  }
                >
                  Deactivate
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
