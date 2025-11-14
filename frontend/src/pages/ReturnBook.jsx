import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function ReturnBook(){
  const [issues, setIssues] = useState([]);
  useEffect(()=>{ const load=async()=> setIssues((await API.get('/issue')).data); load(); },[]);

  const doReturn = async (id)=>{ await API.post('/issue/return', { issueId: id }); alert('Returned'); setIssues((await API.get('/issue')).data); };

  return (
    <div>
      <h1 className="title">Return Item</h1>
      <div className="card-list">
        {issues.map(i=>(
          <div className="card" key={i._id}>
            <h3>{i.itemName}</h3>
            <p>Member: {i.membershipId}</p>
            <p>Issue Date: {new Date(i.issueDate).toLocaleDateString()}</p>
            <p>Return Date: {new Date(i.returnDate).toLocaleDateString()}</p>
            {i.actualReturnDate ? <p>Returned: {new Date(i.actualReturnDate).toLocaleDateString()}</p> : <button className="btn" onClick={()=>doReturn(i._id)}>Return</button>}
          </div>
        ))}
      </div>
    </div>
  );
}