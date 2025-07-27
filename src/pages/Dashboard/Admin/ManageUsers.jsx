import { useEffect, useState } from "react";
import useAxios from "../../../hooks/useAxios";
import Swal from "sweetalert2";

const ManageUsers = () => {
  const axios = useAxios();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("/users").then((res) => {
      setUsers(res.data);
    });
  }, [axios]);

  const handleMakeModerator = async (userEmail) => {
    try {
      const res = await axios.patch(`/users/${userEmail}/role`, {
        role: "moderator",
      });
      if (res.data.message) {
        Swal.fire("Success!", "User promoted to Moderator.", "success");
        refetchUsers();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleMakeAdmin = async (userEmail) => {
    try {
      const res = await axios.patch(`/users/${userEmail}/role`, {
        role: "admin",
      });
      if (res.data.message) {
        Swal.fire("Success!", "User promoted to Admin.", "success");
        refetchUsers();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const refetchUsers = () => {
    axios.get("/users").then((res) => {
      setUsers(res.data);
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Users</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>User Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Make Moderator</th>
              <th>Make Admin</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.name || "No Name"}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <button
                    onClick={() => handleMakeModerator(user.email)}
                    className="btn btn-sm btn-outline btn-primary"
                    disabled={
                      user.role === "moderator" || user.role === "admin"
                    }
                  >
                    Make Moderator
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => handleMakeAdmin(user.email)}
                    className="btn btn-sm btn-outline btn-secondary"
                    disabled={user.role === "admin"}
                  >
                    Make Admin
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
