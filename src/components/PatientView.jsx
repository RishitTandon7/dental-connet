import React, { useState } from 'react';
import { Calendar, MessageSquare, Clock, CheckCircle } from 'lucide-react';

const INITIAL_SLOTS = [
    { id: 1, time: '09:00 AM', available: true },
    { id: 2, time: '10:00 AM', available: false }, // Books
    { id: 3, time: '11:00 AM', available: true },
    { id: 4, time: '01:00 PM', available: true },
    { id: 5, time: '02:00 PM', available: true },
    { id: 6, time: '03:00 PM', available: false },
    { id: 7, time: '04:00 PM', available: true },
];

export default function PatientView({ user }) {
    const [activeTab, setActiveTab] = useState('appointments');
    const [slots, setSlots] = useState(INITIAL_SLOTS);
    const [booked, setBooked] = useState([
        { id: 101, time: '10:00 AM', date: 'Today', status: 'Confirmed' }
    ]);

    const [messages, setMessages] = useState([
        { id: 1, sender: 'doc', text: 'Hello! I noticed you are due for a checkup.' },
        { id: 2, sender: 'me', text: 'Hi Dr., yes I was looking at booking for tomorrow.' }
    ]);
    const [inputMsg, setInputMsg] = useState('');

    const handleBook = (slot) => {
        if (!slot.available) return;
        const confirm = window.confirm(`Book appointment for ${slot.time}?`);
        if (confirm) {
            setSlots(slots.map(s => s.id === slot.id ? { ...s, available: false } : s));
            setBooked([...booked, { id: Date.now(), time: slot.time, date: 'Today', status: 'Pending' }]);
            alert('Appointment request sent!');
        }
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (!inputMsg.trim()) return;
        setMessages([...messages, { id: Date.now(), sender: 'me', text: inputMsg }]);
        setInputMsg('');
        // Mock auto-reply
        setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'doc', text: 'Thanks, I will check my schedule.' }]);
        }, 1000);
    };

    return (
        <div className="fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Patient Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Welcome back, {user.name}.</p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    onClick={() => setActiveTab('appointments')}
                    className={`btn ${activeTab === 'appointments' ? 'btn-primary' : 'btn-outline'}`}
                >
                    <Calendar size={18} /> Appointments
                </button>
                <button
                    onClick={() => setActiveTab('messages')}
                    className={`btn ${activeTab === 'messages' ? 'btn-primary' : 'btn-outline'}`}
                >
                    <MessageSquare size={18} /> Messages
                </button>
            </div>

            {activeTab === 'appointments' && (
                <div className="grid-cols-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Available Slots (Today)</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem' }}>
                            {slots.map(slot => (
                                <button
                                    key={slot.id}
                                    onClick={() => handleBook(slot)}
                                    disabled={!slot.available}
                                    style={{
                                        padding: '1rem',
                                        borderRadius: 'var(--radius)',
                                        border: '1px solid var(--border)',
                                        backgroundColor: slot.available ? '#ecfdf5' : '#f1f5f9',
                                        color: slot.available ? '#047857' : '#94a3b8',
                                        cursor: slot.available ? 'pointer' : 'not-allowed',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    <Clock size={20} />
                                    <span style={{ fontWeight: 'bold' }}>{slot.time}</span>
                                    <span style={{ fontSize: '0.8rem' }}>{slot.available ? 'Free' : 'Booked'}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>My Appointments</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {booked.map(appt => (
                                <div key={appt.id} style={{ padding: '1rem', backgroundColor: 'var(--background)', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: 'bold' }}>{appt.date} - {appt.time}</div>
                                        <div style={{ fontSize: '0.875rem', color: appt.status === 'Confirmed' ? 'green' : 'orange' }}>{appt.status}</div>
                                    </div>
                                    {appt.status === 'Confirmed' && <CheckCircle size={20} color="green" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'messages' && (
                <div className="card" style={{ maxWidth: '800px', margin: '0 auto', height: '600px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', fontWeight: 'bold' }}>
                        Chat with Dr. Sarah Smith
                    </div>
                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {messages.map(msg => (
                            <div key={msg.id} style={{
                                alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                                backgroundColor: msg.sender === 'me' ? 'var(--primary)' : '#f1f5f9',
                                color: msg.sender === 'me' ? 'white' : 'black',
                                padding: '0.75rem 1rem',
                                borderRadius: '1rem',
                                maxWidth: '70%'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                    </div>
                    <form onSubmit={sendMessage} style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}>
                        <input
                            className="input"
                            value={inputMsg}
                            onChange={e => setInputMsg(e.target.value)}
                            placeholder="Type a message..."
                        />
                        <button type="submit" className="btn btn-primary">Send</button>
                    </form>
                </div>
            )}
        </div>
    );
}
