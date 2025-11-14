import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Movies from './pages/Movies';
import Students from './pages/Memberships';
import Transactions from './pages/Transactions';
import Login from './pages/Login';
import AdminHome from './pages/AdminHome';
import UserHome from './pages/UserHome';
import IssueBook from './pages/IssueBook';
import ReturnBook from './pages/ReturnBook';
import PayFine from './pages/PayFine';
import AvailabilityCheck from './pages/AvailabilityCheck';
import ProtectedRoute from './components/ProtectedRoute';

export default function App(){
  return (
    <div>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/books" element={<Books/>} />
          <Route path="/movies" element={<Movies/>} />
          <Route path="/memberships" element={<Students/>} />
          <Route path="/transactions" element={<Transactions/>} />
          <Route path="/availability" element={<AvailabilityCheck/>} />
          <Route path="/issue" element={<IssueBook/>} />
          <Route path="/return" element={<ReturnBook/>} />
          <Route path="/payfine" element={<PayFine/>} />

          <Route path="/login" element={<Login/>} />

          <Route path="/admin/home" element={
            <ProtectedRoute role="admin"><AdminHome/></ProtectedRoute>
          } />

          <Route path="/user/home" element={
            <ProtectedRoute role="user"><UserHome/></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to='/' replace />} />
        </Routes>
      </main>
    </div>
  );
}
