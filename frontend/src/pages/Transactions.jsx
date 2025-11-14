import React from 'react';
import { Link } from 'react-router-dom';

export default function Transactions(){
  return (
    <div>
      <h1 className="title">Transactions</h1>
      <div className="buttons-row">
        <Link to="/availability" className="btn">Check Availability</Link>
        <Link to="/issue" className="btn">Issue Book/Movie</Link>
        <Link to="/return" className="btn">Return</Link>
        <Link to="/payfine" className="btn">Pay Fine</Link>
      </div>
    </div>
  );
}
