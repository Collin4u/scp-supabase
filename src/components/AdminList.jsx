import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';


export default function AdminList() {
const [rows, setRows] = useState([]);


const load = async () => {
const { data, error } = await supabase
.from('scp')
.select('id, item, class, created_at')
.order('created_at', { ascending: false });
if (!error) setRows(data ?? []);
};


useEffect(() => { load(); }, []);


const onDelete = async (id) => {
if (!confirm('Delete this entry?')) return;
const { error } = await supabase.from('scp').delete().eq('id', id);
if (!error) load();
};


return (
<div>
<table className="table">
<thead>
<tr>
<th>Item</th>
<th>Class</th>
<th>Created</th>
<th style={{ width: 160 }}>Actions</th>
</tr>
</thead>
<tbody>
{rows.map((r) => (
<tr key={r.id}>
<td>{r.item}</td>
<td>{r.class || '—'}</td>
<td className="muted">{new Date(r.created_at).toLocaleString()}</td>
<td>
<Link className="pill" to={`/admin/edit/${r.id}`}>Edit</Link>
<button className="danger" onClick={() => onDelete(r.id)}>Delete</button>
</td>
</tr>
))}
{rows.length === 0 && (
<tr>
<td className="muted" colSpan={4}>No entries yet.</td>
</tr>
)}
</tbody>
</table>
</div>
);
}