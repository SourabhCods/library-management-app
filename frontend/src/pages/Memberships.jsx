import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Memberships(){
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({ membershipId:'', firstName:'', lastName:'', contact:'', address:'', aadhar:'' });

  const load = async ()=> { const res = await API.get('/membership'); setMembers(res.data); };
  useEffect(()=>{ load(); },[]);

  const add = async (e)=>{ e.preventDefault(); await API.post('/membership', form); setForm({membershipId:'', firstName:'', lastName:'', contact:'', address:'', aadhar:''}); load(); };

  return (
    <div>
      <h1 className="title">Memberships</h1>
      <form className="form" onSubmit={add}>
        <input placeholder="Membership ID" value={form.membershipId} onChange={e=>setForm({...form, membershipId:e.target.value})} required />
        <input placeholder="First Name" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} required />
        <input placeholder="Last Name" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} />
        <input placeholder="Contact" value={form.contact} onChange={e=>setForm({...form, contact:e.target.value})} />
        <input placeholder="Address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
        <input placeholder="Aadhar" value={form.aadhar} onChange={e=>setForm({...form, aadhar:e.target.value})} />
        <button className="btn" type="submit">Add Membership</button>
      </form>

      <div className="card-list">
        {members.map(m=>(
          <div className="card" key={m._id}>
            <h3>{m.firstName} {m.lastName}</h3>
            <p>ID: {m.membershipId}</p>
            <p>Contact: {m.contact}</p>
            <p>Status: {m.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
