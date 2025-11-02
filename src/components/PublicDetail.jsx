import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function PublicDetail() {
  const { id } = useParams();
  const [row, setRow] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('scp').select('*').eq('id', id).single();
      setRow(data);
    })();
  }, [id]);

  if (!row) return <p className="muted">Loading…</p>;

  return (
    <article className="doc">
      {row.image && <img src={row.image} alt={row.item} className="doc-img" />}
      <h2 className="doc-title">{row.item}</h2>
      <div className="chip big">{row.class || 'Unclassified'}</div>
      <p className="muted">Created: {new Date(row.created_at).toLocaleString()}</p>

      {row.containment && (
        <section>
          <h3>Containment Procedures</h3>
          <p>{row.containment}</p>
        </section>
      )}
      {row.description && (
        <section>
          <h3>Description</h3>
          <p>{row.description}</p>
        </section>
      )}

      <Link className="pill" to="/">← Back</Link>
    </article>
  );
}
