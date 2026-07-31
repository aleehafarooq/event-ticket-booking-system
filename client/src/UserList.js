import React from 'react';
import axios from 'axios';

function UserList({ users, refresh }) {
  const deleteUser = async (id) => {
    try {
      await axios.delete(`/api/users/${id}`);
      refresh();
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  return (
    <div className="list-card">
      <h2>All Users ({users.length})</h2>
      {users.length === 0 ? (
        <p className="empty-msg">No users yet. Add one above!</p>
      ) : (
        users.map(user => (
          <div className="user-item" key={user._id}>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </div>
            <button className="btn-delete" onClick={() => deleteUser(user._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default UserList;
