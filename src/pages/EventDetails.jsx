import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function EventDetails() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const [event, setEvent] = useState(null);

  useEffect(() => {
    axios.get(import.meta.env.VITE_API_URL + '/api/events/' + id)
      .then(res => setEvent(res.data));
  }, [id]);

  const handleRSVP = () => {
    axios.post(import.meta.env.VITE_API_URL + `/api/events/${id}/rsvp`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => alert('RSVP success'));
  };

  if (!event) return <p>Loading...</p>;

  return (
    <div>
      <img src={event.image || 'https://via.placeholder.com/600'} alt="" className="w-full h-60 object-cover rounded" />
      <h1 className="text-3xl font-bold mt-4">{event.title}</h1>
      <p className="text-gray-600">{new Date(event.startDate).toLocaleString()}</p>
      <p className="mt-2">{event.description}</p>
      <button onClick={handleRSVP} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">RSVP</button>
    </div>
  );
}