import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  const doLogout = () => { logout(); nav('/login'); };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">LMS</Link>
        <Link to="/">Dashboard</Link>
        <Link to="/books">Books</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/memberships">Memberships</Link>
        <Link to="/transactions">Transactions</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <>
            {user.role === 'admin' && <Link to="/admin/home">Admin</Link>}
            <span className="user-name">{user.name}</span>
            <button className="btn" onClick={doLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn">Login</Link>
        )}
      </div>
    </nav>
  );
}
