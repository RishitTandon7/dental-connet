import React from 'react';
import DoctorView from '../components/DoctorView';
import PatientView from '../components/PatientView';

export default function Dashboard({ user }) {
    return (
        <div style={{ padding: '2rem 0', minHeight: '80vh' }}>
            <div className="container">
                {user.role === 'doctor' ? <DoctorView user={user} /> : <PatientView user={user} />}
            </div>
        </div>
    );
}
