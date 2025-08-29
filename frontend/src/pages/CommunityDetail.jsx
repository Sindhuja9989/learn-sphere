import React, { useState } from 'react'
import ChannelList from '../components/ChannelList.jsx'
import Chat from '../components/Chat.jsx'
import ResourceList from '../components/ResourceList.jsx'

export default function CommunityDetail({ community }){
  const [channel, setChannel] = useState(null)
  if (!community) return <div className='card'>Select or create a community.</div>
  return (
    <div className='grid grid-2'>
      <ChannelList community={community} onSelect={setChannel} />
      <div className='grid'>
        {channel ? <Chat channel={channel} /> : <div className='card'>Pick a channel to chat.</div>}
        <ResourceList community={community} />
      </div>
    </div>
  )
}
