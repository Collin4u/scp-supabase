import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function NavMenu() {
  const [items, setItems] = useState([]);
  const { pathname } = useLocation();

  async function load() {
    const { data } = await supabase
      .from('scp')
      .select('id, item')
      .order('item', { ascending: true });
    setItems(data || []);
  }

  useEffect(() => {
    load();
    const ch = supabase
      .channel('scp-menu')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'scp' }, load)
      .subscribe();
    return () => supabase.removeChannel(ch);
  }, []);

  return (
    <div>
      <h3 className="h3">Browse Items</h3>
      <ul className="menu">
        {items.map((t) => (
          <li key={t.id}>
            <Link
              className="linkrow"
              to={`/scp/${t.id}`}
              aria-current={pathname === `/scp/${t.id}` ? 'page' : undefined}
            >
              {t.item}
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="muted">No items yet.</li>}
      </ul>
    </div>
  );
}
