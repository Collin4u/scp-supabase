import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate, useParams } from 'react-router-dom';

export default function AdminForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [item, setItem] = useState('');
  const [klass, setKlass] = useState('');
  const [containment, setContainment] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const { data } = await supabase.from('scp').select('*').eq('id', id).single();
      if (data) {
        setItem(data.item || '');
        setKlass(data.class || '');
        setContainment(data.containment || '');
        setDescription(data.description || '');
        setImageUrl(data.image || '');
      }
    })();
  }, [id]);

  const uploadImage = async (file) => {
    const ext = file.name.split('.').pop();
    const path = `scp-${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from('scp-images').upload(path, file);
    if (error) throw error;
    const { data } = supabase.storage.from('scp-images').getPublicUrl(path);
    return data.publicUrl;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let finalImage = imageUrl;
      if (file) finalImage = await uploadImage(file);
      const payload = { item, class: klass, containment, description, image: finalImage };
      if (id) await supabase.from('scp').update(payload).eq('id', id);
      else await supabase.from('scp').insert(payload);
      nav('/admin');
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="form-grid" style={{ maxWidth: 860 }}>
      <div className="row">
        <div className="col">
          <label className="label">SCP Item *</label>
          <input className="input" value={item} onChange={(e) => setItem(e.target.value)} required />
        </div>
        <div className="col">
          <label className="label">Class</label>
          <input className="input" value={klass} onChange={(e) => setKlass(e.target.value)} />
        </div>
      </div>

      <label className="label">Containment</label>
      <textarea className="textarea" value={containment} onChange={(e) => setContainment(e.target.value)} />

      <label className="label">Description</label>
      <textarea className="textarea" value={description} onChange={(e) => setDescription(e.target.value)} />

      <label className="label">Image file (optional)</label>
      <input className="file" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      {imageUrl && <img src={imageUrl} alt="current" className="thumb" />}

      <div className="actions">
        <button className="pill" disabled={saving}>{id ? 'Update' : 'Create'}</button>
        <button className="secondary" type="button" onClick={() => history.back()}>Cancel</button>
      </div>
    </form>
  );
}
