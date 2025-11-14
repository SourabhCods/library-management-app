import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Movies(){
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({ name:'', author:'', serialNo:'', category:'' });

  const load = async ()=> { const res = await API.get('/movies'); setMovies(res.data); };
  useEffect(()=>{ load(); },[]);

  const add = async (e)=>{ e.preventDefault(); await API.post('/movies', form); setForm({name:'',author:'',serialNo:'',category:''}); load(); };

  return (
    <div>
      <h1 className="title">Movies</h1>
      <form className="form" onSubmit={add}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        <input placeholder="Author" value={form.author} onChange={e=>setForm({...form, author:e.target.value})} />
        <input placeholder="Serial No" value={form.serialNo} onChange={e=>setForm({...form, serialNo:e.target.value})} />
        <input placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
        <button className="btn" type="submit">Add Movie</button>
      </form>

      <div className="card-list">
        {movies.map(m=>(
          <div className="card" key={m._id}>
            <h3>{m.name}</h3>
            <p>{m.author}</p>
            <p>Serial: {m.serialNo}</p>
            <p>Status: {m.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
