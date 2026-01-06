import React, { useState } from 'react';
import { Calendar, MessageSquare, Users, Clock, CheckCircle, XCircle, Edit } from 'lucide-react';

const INITIAL_APPOINTMENTS = [
    { id: 101, patient: 'John Doe', time: '10:00 AM', date: 'Today', status: 'Confirmed', procedure: 'Cleaning' },
    { id: 102, patient: 'Jane Smith', time: '02:00 PM', date: 'Today', status: 'Pending', procedure: 'Root Canal' },
    { id: 103, patient: 'Mike Johnson', time: '11:00 AM', date: 'Tomorrow', status: 'Confirmed', procedure: 'Filling' },
];

const INITIAL_PORTFOLIO = [
    { id: 1, title: 'Veneers & Whitening', patient: 'Patient #101', description: 'Complete smile makeover in 2 visits' },
    { id: 2, title: 'Dental Implant', patient: 'Patient #205', description: 'Single tooth replacement with crown' },
    { id: 3, title: 'Orthodontic Treatment', patient: 'Patient #307', description: '18-month Invisalign treatment' },
];

export default function DoctorView({ user }) {
    const [activeTab, setActiveTab] = useState('appointments');
    const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
    const [portfolio, setPortfolio] = useState(INITIAL_PORTFOLIO);
    const [editingSlot, setEditingSlot] = useState(null);

    const [messages, setMessages] = useState([
        { id: 1, sender: 'patient', text: 'Hello Dr., I need to reschedule my appointment.' },
        { id: 2, sender: 'me', text: 'Of course! What time works better for you?' }
    ]);
    const [inputMsg, setInputMsg] = useState('');

    const handleApprove = (id) => {
        setAppointments(appointments.map(a =>
            a.id === id ? { ...a, status: 'Confirmed' } : a
        ));
    };

    const handleReject = (id) => {
        const confirm = window.confirm('Are you sure you want to reject this appointment?');
        if (confirm) {
            setAppointments(appointments.filter(a => a.id !== id));
        }
    };

    const handleEditTime = (appt) => {
        const newTime = prompt('Enter new time:', appt.time);
        if (newTime) {
            setAppointments(appointments.map(a =>
                a.id === appt.id ? { ...a, time: newTime } : a
            ));
        }
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (!inputMsg.trim()) return;
        setMessages([...messages, { id: Date.now(), sender: 'me', text: inputMsg }]);
        setInputMsg('');
        // Mock auto-reply
        setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'patient', text: 'Thank you, Doctor!' }]);
        }, 1000);
    };

    return (
        <div className="fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Doctor Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Welcome back, {user.name}.</p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <button
                    onClick={() => setActiveTab('appointments')}
                    className={`btn ${activeTab === 'appointments' ? 'btn-primary' : 'btn-outline'}`}
                >
                    <Calendar size={18} /> Appointments
                </button>
                <button
                    onClick={() => setActiveTab('patients')}
                    className={`btn ${activeTab === 'patients' ? 'btn-primary' : 'btn-outline'}`}
                >
                    <Users size={18} /> Patients
                </button>
                <button
                    onClick={() => setActiveTab('portfolio')}
                    className={`btn ${activeTab === 'portfolio' ? 'btn-primary' : 'btn-outline'}`}
                >
                    <MessageSquare size={18} /> Portfolio
                </button>
                <button
                    onClick={() => setActiveTab('messages')}
                    className={`btn ${activeTab === 'messages' ? 'btn-primary' : 'btn-outline'}`}
                >
                    <MessageSquare size={18} /> Messages
                </button>
            </div>

            {activeTab === 'appointments' && (
                <div>
                    <div className="card" style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Manage Appointments</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {appointments.map(appt => (
                                <div key={appt.id} style={{
                                    padding: '1.5rem',
                                    backgroundColor: 'var(--background)',
                                    borderRadius: 'var(--radius)',
                                    border: '1px solid var(--border)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: '1rem'
                                }}>
                                    <div style={{ flex: 1, minWidth: '200px' }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                                            {appt.patient}
                                        </div>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            <Clock size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
                                            {appt.date} at {appt.time}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--primary)', marginTop: '0.25rem' }}>
                                            {appt.procedure}
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'inline-flex',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.875rem',
                                        fontWeight: '500',
                                        backgroundColor: appt.status === 'Confirmed' ? '#dcfce7' : '#fef3c7',
                                        color: appt.status === 'Confirmed' ? '#166534' : '#854d0e'
                                    }}>
                                        {appt.status}
                                    </div>

                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => handleEditTime(appt)}
                                            className="btn btn-outline"
                                            style={{ padding: '0.5rem 1rem' }}
                                            title="Edit Time"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        {appt.status === 'Pending' && (
                                            <>
                                                <button
                                                    onClick={() => handleApprove(appt.id)}
                                                    className="btn"
                                                    style={{ backgroundColor: '#16a34a', color: 'white', padding: '0.5rem 1rem' }}
                                                >
                                                    <CheckCircle size={16} /> Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(appt.id)}
                                                    className="btn"
                                                    style={{ backgroundColor: '#dc2626', color: 'white', padding: '0.5rem 1rem' }}
                                                >
                                                    <XCircle size={16} /> Reject
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'patients' && (
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Recent Patients</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Williams'].map((patient, idx) => (
                            <div key={idx} style={{
                                padding: '1rem',
                                backgroundColor: 'var(--background)',
                                borderRadius: 'var(--radius)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <div>
                                    <div style={{ fontWeight: 'bold' }}>{patient}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                        Last visit: {idx === 0 ? 'Today' : `${idx + 1} days ago`}
                                    </div>
                                </div>
                                <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>View Records</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'portfolio' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>My Portfolio</h3>
                        <button className="btn btn-primary">+ Add Case</button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {portfolio.map(item => (
                            <div key={item.id} className="card" style={{ padding: '1.5rem' }}>
                                <div style={{
                                    height: '200px',
                                    backgroundColor: '#e0f2fe',
                                    borderRadius: 'var(--radius)',
                                    marginBottom: '1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--primary)',
                                    fontWeight: 'bold'
                                }}>
                                    Before/After
                                </div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                                    {item.patient}
                                </p>
                                <p style={{ fontSize: '0.875rem' }}>{item.description}</p>
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                    <button className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }}>Edit</button>
                                    <button className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }}>Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'messages' && (
                <div className="card" style={{ maxWidth: '800px', margin: '0 auto', height: '600px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', fontWeight: 'bold' }}>
                        Chat with John Doe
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
