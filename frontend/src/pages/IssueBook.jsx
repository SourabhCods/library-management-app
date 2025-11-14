import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function IssueBook(){
  const [members, setMembers] = useState([]);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ membershipId:'', serialNo:'', itemName:'', type:'book' });
  useEffect(()=>{ const load=async()=>{ setMembers((await API.get('/membership')).data); setItems((await API.get('/books')).data); }; load(); },[]);

  const issue = async (e)=>{ e.preventDefault(); await API.post('/issue/issue', form); alert('Issued'); setForm({ membershipId:'', serialNo:'', itemName:'', type:'book' }); };

  return (
    <div>
      <h1 className="title">Issue Item</h1>
      <form className="form" onSubmit={issue}>
        <select value={form.membershipId} onChange={e=>setForm({...form, membershipId:e.target.value})} required>
          <option value="">Select Member</option>
          {members.map(m=> <option value={m.membershipId} key={m._id}>{m.firstName} {m.lastName} - {m.membershipId}</option>)}
        </select>

        <select value={form.type} onChange={e=>setForm({...form, type:e.target.value})}>
          <option value="book">Book</option>
          <option value="movie">Movie</option>
        </select>

        <select value={form.serialNo} onChange={e=>setForm({...form, serialNo:e.target.value})} required>
          <option value="">Select Serial</option>
          {items.map(i=> <option value={i.serialNo} key={i._id}>{i.serialNo} - {i.name}</option>)}
        </select>

        <input placeholder="Item Name" value={form.itemName} onChange={e=>setForm({...form, itemName:e.target.value})} required />
        <button className="btn" type="submit">Issue</button>
      </form>
    </div>
  );
}
