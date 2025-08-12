import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get(import.meta.env.VITE_API_URL + '/api/events')
      .then(res => setEvents(res.data));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Upcoming Events</h1>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {events.map(ev => (
          <div key={ev._id} className="bg-white shadow rounded p-4">
            <img src={ev.image || 'https://via.placeholder.com/300'} alt="" className="w-full h-40 object-cover rounded" />
            <h2 className="text-xl font-semibold mt-2">{ev.title}</h2>
            <p className="text-sm text-gray-600">{new Date(ev.startDate).toLocaleDateString()}</p>
            <Link to={`/events/${ev._id}`} className="text-blue-500 mt-2 inline-block">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}