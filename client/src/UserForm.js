import React, { useState } from 'react';
import axios from 'axios';

function UserForm({ refresh }) {
  const [name,  setName]  = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = async () => {
    if (!name.trim() || !email.trim()) {
      setError('Both name and email are required.');
      return;
    }
    try {
      await axios.post('/api/users', { name, email });
      setName('');
      setEmail('');
      setError('');
      refresh();
    } catch (err) {
      setError('Failed to add user. Please try again.');
    }
  };

  return (
    <div className="form-card">
      <h2>Add New User</h2>
      {error && <p className="error">{error}</p>}
      <input
        className="input-field"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Full Name"
      />
      <input
        className="input-field"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email Address"
        type="email"
      />
      <button className="btn-primary" onClick={submit}>Add User</button>
    </div>
  );
}

export default UserForm;
