import React, { useState } from 'react';
import API from '../api/api';

export default function AvailabilityCheck(){
  const [form, setForm] = useState({ name:'', type:'book' });
  const [result, setResult] = useState(null);

  const check = async (e)=>{ e.preventDefault(); const res = await API.post('/issue/available', form); setResult(res.data); };

  return (
    <div>
      <h1 className="title">Check Availability</h1>
      <form className="form" onSubmit={check}>
        <select value={form.type} onChange={e=>setForm({...form, type:e.target.value})}>
          <option value="book">Book</option>
          <option value="movie">Movie</option>
        </select>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        <button className="btn" type="submit">Search</button>
      </form>
      {result && <div className="card"><p>Available: {String(result.available)}</p></div>}
    </div>
  );
}
