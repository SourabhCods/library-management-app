import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Books(){
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ name:'', author:'', serialNo:'', category:'' });

  const load = async ()=> { const res = await API.get('/books'); setBooks(res.data); };
  useEffect(()=>{ load(); },[]);

  const add = async (e)=>{ e.preventDefault(); await API.post('/books', form); setForm({name:'',author:'',serialNo:'',category:''}); load(); };

  return (
    <div>
      <h1 className="title">Books</h1>
      <form className="form" onSubmit={add}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        <input placeholder="Author" value={form.author} onChange={e=>setForm({...form, author:e.target.value})} />
        <input placeholder="Serial No" value={form.serialNo} onChange={e=>setForm({...form, serialNo:e.target.value})} />
        <input placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
        <button className="btn" type="submit">Add Book</button>
      </form>

      <div className="card-list">
        {books.map(b=>(
          <div className="card" key={b._id}>
            <h3>{b.name}</h3>
            <p>{b.author}</p>
            <p>Serial: {b.serialNo}</p>
            <p>Status: {b.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
