import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login(){
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const [form, setForm] = useState({ userId:'', password:'' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const u = await login(form.userId, form.password);
      if(u.role === 'admin') nav('/admin/home'); else nav('/user/home');
    } catch (error) {
      setErr(error.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="center-card">
      <h2>Login</h2>
      <form className="form" onSubmit={submit}>
        <input placeholder="User ID" value={form.userId} onChange={e=>setForm({...form, userId:e.target.value})} required />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        <div className="form-actions">
          <button className="btn" type="submit">Login</button>
          <button type="button" className="btn" onClick={()=>setForm({userId:'',password:''})}>Cancel</button>
        </div>
        {err && <div className="error">{err}</div>}
      </form>
    </div>
  );
}
