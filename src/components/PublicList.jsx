import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function PublicList() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('scp')
        .select('id, item, class, containment, description, image')
        .order('item', { ascending: true });
      setRows(data || []);
    })();
  }, []);

  return (
    <div>
      <h2 className="page">SCP Archive</h2>
      <div className="masonry">
        {rows.map((r) => (
          <Link key={r.id} className="card glass linkcard" to={`/scp/${r.id}`}>
            {r.image && <img className="poster" src={r.image} alt={r.item} />}
            <div className="card-body">
              <div className="item">{r.item}</div>
              <div className="chip">{r.class || 'Unclassified'}</div>
              <p className="teaser">{r.containment || r.description || '—'}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
