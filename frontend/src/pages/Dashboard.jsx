import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Dashboard(){
  const [counts, setCounts] = useState({ books:0, movies:0, memberships:0, issues:0 });

  useEffect(()=> {
    const fetchAll = async () => {
      try {
        const [b, m, mem, issues] = await Promise.all([
          API.get('/books'), API.get('/movies'), API.get('/membership'), API.get('/issue')
        ]);
        setCounts({ books: b.data.length, movies: m.data.length, memberships: mem.data.length, issues: issues.data.length });
      } catch (e) { console.error(e); }
    };
    fetchAll();
  }, []);

  return (
    <div>
      <h1 className="title">Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card"><h2>{counts.books}</h2><p>Books</p></div>
        <div className="stat-card"><h2>{counts.movies}</h2><p>Movies</p></div>
        <div className="stat-card"><h2>{counts.memberships}</h2><p>Memberships</p></div>
        <div className="stat-card"><h2>{counts.issues}</h2><p>Active Issues</p></div>
      </div>
    </div>
  );
}
