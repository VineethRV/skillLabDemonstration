import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Form.css';  // Import Form specific styles

const Form = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [usn, setUsn] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/users', {
        name, email, usn
      });
      navigate('/success');
    } catch (error) {
      console.error('There was an error submitting the form!', error);
    }
  };

  const goToUsers = () => {
    navigate('/users');
  };

  return (
    <div className="form-container">
      <h2>Submit Your Details</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="usn">USN:</label>
          <input
            type="text"
            id="usn"
            value={usn}
            onChange={(e) => setUsn(e.target.value)}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
      <br/>
      <button className="view-users-button" onClick={goToUsers}>
        View Users List
      </button>
    </div>
  );
};

export default Form;
