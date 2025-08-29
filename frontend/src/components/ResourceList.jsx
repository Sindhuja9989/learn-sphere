import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ResourceList({ community }){
  const { token } = useAuth();
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({ title:'', url:'', description:'' });

  const load = () => {
    api(`/resources/by-community/${community._id}`, { token }).then(setResources).catch(console.error);
  };

  useEffect(() => { if (community) load(); }, [community]);

  const createRes = async () => {
    const { title, url, description } = form;
    if (!title.trim()) return;
    await api('/resources', { method:'POST', token, body: { communityId: community._id, title, url, description } });
    setForm({ title:'', url:'', description:'' });
    load();
  };

  return (
    <div className='card'>
      <h3>Resources – {community?.name}</h3>
      <div className='list'>
        {resources.map(r => (
          <div key={r._id} className='card'>
            <div><strong>{r.title}</strong></div>
            {r.url ? <a href={r.url} target='_blank' rel='noreferrer'>{r.url}</a> : null}
            <div className='small'>{r.description}</div>
          </div>
        ))}
      </div>
      <div className='grid' style={{marginTop:'1rem'}}>
        <input className='input' placeholder='Title' value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        <input className='input' placeholder='URL' value={form.url} onChange={e=>setForm({...form, url:e.target.value})} />
        <input className='input' placeholder='Description' value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <button className='btn primary' onClick={createRes}>Add Resource</button>
      </div>
    </div>
  )
}
