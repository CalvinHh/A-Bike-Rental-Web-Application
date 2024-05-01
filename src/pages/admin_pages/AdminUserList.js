import React, { useState, useEffect } from "react";
import "../css/AdminUserList.css";
import EditUser from "./AdminEdituser"; // Import EditUser component

function AdminUserList() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editUserId, setEditUserId] = useState(null);

  // Fetch users from the API when the component mounts
  useEffect(() => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  // Filtered users based on search term
  const filteredUsers = searchTerm
    ? users.filter((user) =>
        Object.values(user).some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    : users;

  const handleDelete = (userId) => {
    fetch(`http://127.0.0.1:8000/users/${userId}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (response.ok) {
          setUsers((prevUsers) =>
            prevUsers.filter((user) => user.user_id !== userId)
          );
        } else {
          throw new Error("Failed to delete the user");
        }
      })
      .catch((error) => {
        console.error("There was an error:", error);
      });
  };

  const handleEdit = (userId) => {
    setEditUserId(userId);
  };

  const handleCancelEdit = () => {
    setEditUserId(null);
  };

  const handleSaveEdit = (updatedUser) => {
    fetch(`http://127.0.0.1:8000/users/${updatedUser.user_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    })
      .then((response) => {
        if (response.ok) {
          // If the update is successful, update the local state
          setUsers((prevUsers) =>
            prevUsers.map((user) =>
              user.user_id === updatedUser.user_id ? updatedUser : user
            )
          );
          setEditUserId(null);
        } else {
          throw new Error("Failed to update the user");
        }
      })
      .catch((error) => {
        console.error("There was an error:", error);
      });
  };

  const handleUserUpdate = (updatedUser) => {
    // Placeholder for handleUserUpdate function
    // Implement your logic to update user data here
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <table className="user-table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Registration Date</th>
            <th>Last Login</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.user_id}>
              {editUserId === user.user_id ? (
                <td colSpan="7">
                  <EditUser
                    user={user}
                    onCancel={handleCancelEdit}
                    onSave={handleSaveEdit}
                    onUserUpdate={handleUserUpdate} // Pass handleUserUpdate function here
                  />
                </td>
              ) : (
                <>
                  <td>{user.user_id}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.phone_number}</td>
                  <td>{user.registration_date}</td>
                  <td>{user.last_login}</td>
                  <td>
                    <button onClick={() => handleEdit(user.user_id)}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(user.user_id)}>
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminUserList;
