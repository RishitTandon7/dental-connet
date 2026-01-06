import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smile, Mail, Lock, User, Stethoscope } from 'lucide-react';

export default function Login({ onLogin }) {
    const [role, setRole] = useState('patient');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email && password) {
            onLogin(role, { email, name: role === 'doctor' ? 'Dr. Sarah Smith' : 'John Doe' });
            navigate('/dashboard');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--cream)',
            padding: '2rem 0'
        }}>
            <div className="container" style={{ maxWidth: '480px' }}>
                <div className="card" style={{ padding: '3rem' }}>
                    {/* Logo & Header */}
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            background: 'var(--teal)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1.5rem'
                        }}>
                            <Smile size={40} color="white" strokeWidth={2} />
                        </div>

                        <h1 style={{
                            fontSize: '2rem',
                            fontWeight: 600,
                            marginBottom: '0.5rem',
                            color: 'var(--navy)'
                        }}>
                            Patient Portal
                        </h1>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Sign in to access your account
                        </p>
                    </div>

                    {/* Role Selector */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '1rem',
                        marginBottom: '2rem'
                    }}>
                        <button
                            onClick={() => setRole('patient')}
                            style={{
                                padding: '1.25rem',
                                border: role === 'patient' ? '2px solid var(--teal)' : '1.5px solid var(--gray-300)',
                                background: role === 'patient' ? 'var(--ice-blue)' : 'white',
                                borderRadius: '0.375rem',
                                cursor: 'pointer',
                                textAlign: 'center',
                                transition: 'all 0.2s'
                            }}
                        >
                            <User
                                size={28}
                                style={{
                                    margin: '0 auto 0.75rem',
                                    color: role === 'patient' ? 'var(--teal)' : 'var(--gray-600)'
                                }}
                            />
                            <div style={{
                                fontWeight: 600,
                                color: role === 'patient' ? 'var(--navy)' : 'var(--text-secondary)'
                            }}>
                                Patient
                            </div>
                        </button>

                        <button
                            onClick={() => setRole('doctor')}
                            style={{
                                padding: '1.25rem',
                                border: role === 'doctor' ? '2px solid var(--teal)' : '1.5px solid var(--gray-300)',
                                background: role === 'doctor' ? 'var(--ice-blue)' : 'white',
                                borderRadius: '0.375rem',
                                cursor: 'pointer',
                                textAlign: 'center',
                                transition: 'all 0.2s'
                            }}
                        >
                            <Stethoscope
                                size={28}
                                style={{
                                    margin: '0 auto 0.75rem',
                                    color: role === 'doctor' ? 'var(--teal)' : 'var(--gray-600)'
                                }}
                            />
                            <div style={{
                                fontWeight: 600,
                                color: role === 'doctor' ? 'var(--navy)' : 'var(--text-secondary)'
                            }}>
                                Doctor
                            </div>
                        </button>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: 500,
                                color: 'var(--text-secondary)',
                                fontSize: '0.9375rem'
                            }}>
                                Email Address
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Mail
                                    size={18}
                                    style={{
                                        position: 'absolute',
                                        left: '1rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--text-muted)'
                                    }}
                                />
                                <input
                                    type="email"
                                    className="input"
                                    placeholder={role === 'doctor' ? 'doctor@example.com' : 'patient@example.com'}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    style={{ paddingLeft: '3rem' }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: 500,
                                color: 'var(--text-secondary)',
                                fontSize: '0.9375rem'
                            }}>
                                Password
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Lock
                                    size={18}
                                    style={{
                                        position: 'absolute',
                                        left: '1rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--text-muted)'
                                    }}
                                />
                                <input
                                    type="password"
                                    className="input"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    style={{ paddingLeft: '3rem' }}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                fontSize: '1rem',
                                marginBottom: '1rem',
                                justifyContent: 'center'
                            }}
                        >
                            Sign In
                        </button>

                        <div style={{ textAlign: 'center' }}>
                            <a href="#" style={{
                                color: 'var(--teal)',
                                fontSize: '0.9375rem',
                                fontWeight: 500
                            }}>
                                Forgot password?
                            </a>
                        </div>
                    </form>

                    <div className="divider"></div>

                    <p style={{
                        textAlign: 'center',
                        fontSize: '0.9375rem',
                        color: 'var(--text-muted)'
                    }}>
                        New patient? <a href="#" style={{ color: 'var(--teal)', fontWeight: 500 }}>Create account</a>
                    </p>
                </div>

                {/* Demo Info */}
                <div style={{
                    marginTop: '1.5rem',
                    padding: '1rem',
                    background: 'white',
                    borderRadius: '0.375rem',
                    border: '1px solid var(--gray-200)',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        <strong>Demo:</strong> Use any email and password to sign in
                    </p>
                </div>
            </div>
        </div>
    );
}
