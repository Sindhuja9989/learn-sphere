import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ChannelList({ community, onSelect }){
  const { token } = useAuth();
  const [channels, setChannels] = useState([]);
  const [name, setName] = useState('');

  useEffect(() => {
    if (!community) return;
    api(`/channels/by-community/${community._id}`, { token })
      .then(setChannels).catch(console.error);
  }, [community, token]);

  const createChannel = async () => {
    if (!name.trim()) return;
    const c = await api('/channels', {
      method: 'POST',
      body: { communityId: community._id, name },
      token
    });
    setChannels(s => [...s, c]);
    setName('');
  };

  return (
    <div className='card'>
      <h3>Channels in {community?.name}</h3>
      <div className='list'>
        {channels.map(ch => (
          <button key={ch._id} className='btn' onClick={() => onSelect(ch)}>
            #{ch.name}
          </button>
        ))}
      </div>
      <div style={{marginTop:'1rem'}} className='grid'>
        <input className='input' value={name} onChange={e=>setName(e.target.value)} placeholder='New channel name' />
        <button className='btn primary' onClick={createChannel}>Create Channel</button>
      </div>
    </div>
  )
}
