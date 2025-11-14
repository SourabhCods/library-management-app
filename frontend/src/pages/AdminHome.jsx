import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function AdminHome(){
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h1 className="title">Admin Home</h1>
      <p>Welcome, {user?.name}</p>
      <div className="buttons-row">
        <a className="btn" href="/books">Manage Books</a>
        <a className="btn" href="/movies">Manage Movies</a>
        <a className="btn" href="/memberships">Manage Memberships</a>
        <a className="btn" href="/transactions">Transactions</a>
      </div>
    </div>
  );
}