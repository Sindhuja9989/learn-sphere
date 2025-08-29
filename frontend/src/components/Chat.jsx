import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export default function Chat({ channel }){
  const { token, user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const socketRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (!channel) return;
    api(`/messages/by-channel/${channel._id}`, { token }).then(setMessages).catch(console.error);
  }, [channel, token]);

  useEffect(() => {
    if (!channel) return;
    const socket = io(SOCKET_URL, { transports: ['websocket'] });
    socketRef.current = socket;
    socket.emit('join', { channelId: channel._id });
    socket.on('message', (payload) => {
      if (payload.channelId === channel._id) {
        setMessages(prev => [...prev, { content: payload.message, user: { name: payload.userName, role: payload.userRole }, createdAt: new Date().toISOString() }]);
      }
    });
    return () => socket.disconnect();
  }, [channel]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const send = async () => {
    if (!text.trim()) return;
    // Persist to DB
    await api('/messages', { method: 'POST', token, body: { channelId: channel._id, content: text } }).catch(console.error);
    // Emit realtime
    socketRef.current?.emit('message', { channelId: channel._id, message: text, userName: user.name, userRole: user.role });
    setText('');
  };

  return (
    <div className='card'>
      <h3>Chat – #{channel?.name}</h3>
      <div className='chat' ref={listRef}>
        {messages.map((m, idx) => (
          <div key={idx} className='message'>
            <div><strong>{m.user?.name || 'User'}</strong> <span className='badge'>{m.user?.role || ''}</span></div>
            <div>{m.content}</div>
          </div>
        ))}
      </div>
      <div className='grid' style={{marginTop:'0.6rem', gridTemplateColumns:'1fr auto'}}>
        <input className='input' value={text} onChange={e=>setText(e.target.value)} placeholder='Type message...' onKeyDown={e=>e.key==='Enter'&&send()} />
        <button className='btn primary' onClick={send}>Send</button>
      </div>
    </div>
  )
}
