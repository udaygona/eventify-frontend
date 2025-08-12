import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <header className="bg-white shadow p-4 flex justify-between">
        <Link to="/" className="text-xl font-bold">Eventify</Link>
        <nav>
          <Link to="/" className="px-2">Home</Link>
        </nav>
      </header>
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/:id" element={<EventDetails />} />
        </Routes>
      </main>
    </AuthProvider>
  );
}