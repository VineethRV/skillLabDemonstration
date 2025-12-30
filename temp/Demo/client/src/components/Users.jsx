import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Users.css';  // Import Users specific styles

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/users');
        setUsers(response.data);
      } catch (error) {
        console.error('There was an error fetching the users!', error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="users-container">
      <h2>Users List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email} - {user.usn}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
