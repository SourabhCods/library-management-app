import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function UserHome(){
  const { user } = useContext(AuthContext);
  return (
    <div>
      <h1 className="title">User Home</h1>
      <p>Welcome, {user?.name}</p>
      <p>Use the menu to browse books/movies and manage your transactions.</p>
    </div>
  );
}
