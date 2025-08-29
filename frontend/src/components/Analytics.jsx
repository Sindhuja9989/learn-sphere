import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Analytics({ community }){
  const { token } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!community) return;
    api(`/analytics/community/${community._id}`, { token }).then(setData).catch(console.error);
  }, [community, token]);

  if (!community) return null;
  if (!data) return <div className='card'>Loading analytics...</div>;

  const labels = ['Messages','Resources','Channels','Members'];
  const values = [data.messages, data.resources, data.channels, data.members];

  return (
    <div className='card'>
      <h3>Engagement Analytics – {community.name}</h3>
      <Bar data={{
        labels,
        datasets: [{ label: 'Counts', data: values }]
      }} />
    </div>
  )
}
