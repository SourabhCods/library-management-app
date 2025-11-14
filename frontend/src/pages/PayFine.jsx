import React, { useState } from 'react';
import API from '../api/api';

export default function PayFine(){
  const [form, setForm] = useState({ membershipId:'', serialNo:'', amount:0 });

  const pay = async (e)=>{ e.preventDefault(); await API.post('/fine/pay', form); alert('Fine paid'); setForm({ membershipId:'', serialNo:'', amount:0 }); };

  return (
    <div>
      <h1 className="title">Pay Fine</h1>
      <form className="form" onSubmit={pay}>
        <input placeholder="Membership ID" value={form.membershipId} onChange={e=>setForm({...form, membershipId:e.target.value})} required />
        <input placeholder="Serial No" value={form.serialNo} onChange={e=>setForm({...form, serialNo:e.target.value})} required />
        <input type="number" placeholder="Amount" value={form.amount} onChange={e=>setForm({...form, amount:Number(e.target.value)})} required />
        <button className="btn" type="submit">Pay</button>
      </form>
    </div>
  );
}
