import React from 'react';
import smileImg from '../assets/smile-premium.png';
import procedureImg from '../assets/procedure.png';
import { Calendar, Award, GraduationCap, Users, Shield, CheckCircle, Phone, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div>
            {/* Hero Section - Clean & Professional */}
            <section style={{
                background: 'var(--cream)',
                padding: '6rem 0 4rem',
                borderBottom: '1px solid var(--gray-200)'
            }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <div className="badge badge-primary mb-md">
                            Trusted Dental Care Since 2010
                        </div>

                        <h1 style={{
                            marginBottom: '1.5rem',
                            fontWeight: 600,
                            color: 'var(--navy)'
                        }}>
                            Excellence in Dental Care,
                            <br />One Smile at a Time
                        </h1>

                        <p style={{
                            fontSize: '1.125rem',
                            marginBottom: '2.5rem',
                            color: 'var(--text-secondary)',
                            lineHeight: '1.8'
                        }}>
                            Dr. Sarah Smith and our experienced team provide comprehensive dental services
                            in a comfortable, state-of-the-art facility.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/login" className="btn btn-primary">
                                <Calendar size={18} />
                                Book Appointment
                            </Link>
                            <a href="#contact" className="btn btn-outline">
                                <Phone size={18} />
                                (555) 123-4567
                            </a>
                        </div>
                    </div>

                    {/* Stats */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '2rem',
                        marginTop: '4rem',
                        padding: '2.5rem',
                        background: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid var(--gray-200)'
                    }}>
                        {[
                            { icon: <Users size={28} />, number: '2,500+', label: 'Patients Served' },
                            { icon: <Award size={28} />, number: '15+', label: 'Years Experience' },
                            { icon: <Shield size={28} />, number: '98%', label: 'Satisfaction Rate' },
                            { icon: <Clock size={28} />, number: '24/7', label: 'Emergency Care' }
                        ].map((stat, idx) => (
                            <div key={idx} className="stat-card">
                                <div style={{ color: 'var(--teal)', marginBottom: '0.75rem' }}>
                                    {stat.icon}
                                </div>
                                <div className="stat-number">{stat.number}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Dr. Sarah - Professional Bio */}
            <section id="about" className="section">
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                        gap: '4rem',
                        alignItems: 'center'
                    }}>
                        <div>
                            <div style={{
                                borderRadius: '0.5rem',
                                overflow: 'hidden',
                                border: '1px solid var(--gray-200)'
                            }}>
                                <img
                                    src={procedureImg}
                                    alt="Dr. Sarah Smith"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="badge badge-info mb-md">About Our Practice</div>
                            <h2 style={{ marginBottom: '1.5rem' }}>
                                Meet Dr. Sarah Smith, DDS
                            </h2>
                            <p style={{ marginBottom: '1.5rem' }}>
                                Dr. Smith graduated from Harvard School of Dental Medicine in 2009 and has been
                                providing exceptional dental care to our community for over 15 years. She is
                                board-certified by the American Board of Cosmetic Dentistry.
                            </p>
                            <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                                Our practice specializes in both preventive and cosmetic dentistry, combining
                                advanced technology with a gentle, patient-centered approach.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {[
                                    { icon: <GraduationCap size={20} />, text: 'DDS, Harvard School of Dental Medicine' },
                                    { icon: <Award size={20} />, text: 'Board Certified in Cosmetic Dentistry' },
                                    { icon: <Users size={20} />, text: 'Member, American Dental Association' },
                                    { icon: <Shield size={20} />, text: '200+ Hours Annual Continuing Education' }
                                ].map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{
                                            color: 'var(--teal)',
                                            flexShrink: 0
                                        }}>
                                            {item.icon}
                                        </div>
                                        <span style={{ color: 'var(--text-secondary)' }}>{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services - Clean Grid */}
            <section id="services" className="section-alt">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="badge badge-primary mb-md">Our Services</div>
                        <h2 style={{ marginBottom: '1rem' }}>Comprehensive Dental Care</h2>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                            From routine checkups to advanced cosmetic procedures, we offer complete dental solutions.
                        </p>
                    </div>

                    <div className="grid-cols-3">
                        {[
                            {
                                title: 'Preventive Care',
                                description: 'Regular checkups, cleanings, X-rays, and oral cancer screenings to maintain optimal oral health.',
                                items: ['Routine Exams', 'Professional Cleaning', 'Fluoride Treatment']
                            },
                            {
                                title: 'Cosmetic Dentistry',
                                description: 'Transform your smile with veneers, whitening, bonding, and complete smile makeovers.',
                                items: ['Porcelain Veneers', 'Teeth Whitening', 'Smile Makeovers']
                            },
                            {
                                title: 'Restorative Care',
                                description: 'Dental implants, crowns, bridges, and root canal therapy to restore function and appearance.',
                                items: ['Dental Implants', 'Crowns & Bridges', 'Root Canal Therapy']
                            }
                        ].map((service, idx) => (
                            <div key={idx} className="card">
                                <h3 style={{
                                    fontSize: '1.5rem',
                                    marginBottom: '1rem',
                                    color: 'var(--navy)'
                                }}>
                                    {service.title}
                                </h3>
                                <p style={{
                                    marginBottom: '1.5rem',
                                    color: 'var(--text-secondary)',
                                    lineHeight: '1.7'
                                }}>
                                    {service.description}
                                </p>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {service.items.map((item, i) => (
                                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <CheckCircle size={16} color="var(--teal)" />
                                            <span style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials - Real & Authentic */}
            <section id="testimonials" className="section">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="badge badge-gold mb-md">Patient Testimonials</div>
                        <h2 style={{ marginBottom: '1rem' }}>What Our Patients Say</h2>
                    </div>

                    <div className="grid-cols-3">
                        {[
                            {
                                name: 'Jennifer Martinez',
                                text: 'Dr. Smith and her team are exceptional. I was nervous about getting veneers, but they made the entire process comfortable and the results are incredible.',
                                rating: 5
                            },
                            {
                                name: 'Robert Chen',
                                text: 'Best dental experience I\'ve ever had. The office is modern, the staff is friendly, and Dr. Smith really takes time to explain everything.',
                                rating: 5
                            },
                            {
                                name: 'Emily Thompson',
                                text: 'I have been a patient for 5 years now. The care is always top-notch and they genuinely care about your comfort and results.',
                                rating: 5
                            }
                        ].map((testimonial, idx) => (
                            <div key={idx} className="card" style={{ borderLeft: '3px solid var(--gold)' }}>
                                <div style={{
                                    display: 'flex',
                                    gap: '0.25rem',
                                    marginBottom: '1rem',
                                    color: 'var(--gold)'
                                }}>
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <span key={i}>★</span>
                                    ))}
                                </div>
                                <p style={{
                                    marginBottom: '1.5rem',
                                    fontStyle: 'italic',
                                    color: 'var(--text-secondary)',
                                    lineHeight: '1.7'
                                }}>
                                    "{testimonial.text}"
                                </p>
                                <div style={{
                                    fontWeight: 600,
                                    color: 'var(--navy)'
                                }}>
                                    — {testimonial.name}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies - Portfolio */}
            <section className="section-alt">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="badge badge-primary mb-md">Before & After</div>
                        <h2 style={{ marginBottom: '1rem' }}>Smile Transformations</h2>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                            See real results from our patients' smile transformation journeys.
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        {[
                            { title: 'Complete Smile Makeover', procedure: '8 Porcelain Veneers', duration: '2 Visits' },
                            { title: 'Teeth Whitening', procedure: 'Professional Whitening', duration: '1 Visit' },
                            { title: 'Dental Implants', procedure: 'Full Arch Restoration', duration: '4 Months' }
                        ].map((case_study, idx) => (
                            <div key={idx} className="card" style={{ padding: 0 }}>
                                <div style={{
                                    height: '300px',
                                    background: 'var(--gray-100)',
                                    overflow: 'hidden'
                                }}>
                                    <img
                                        src={smileImg}
                                        alt={case_study.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{ padding: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                                        {case_study.title}
                                    </h3>
                                    <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                        {case_study.procedure}
                                    </p>
                                    <div className="badge badge-info">
                                        <Clock size={14} />
                                        {case_study.duration}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact / CTA */}
            <section id="contact" className="section" style={{ background: 'var(--navy)', color: 'white' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>
                            Ready to Schedule Your Visit?
                        </h2>
                        <p style={{
                            fontSize: '1.125rem',
                            marginBottom: '2.5rem',
                            color: 'rgba(255, 255, 255, 0.9)'
                        }}>
                            Our friendly team is here to help. Call us or book your appointment online today.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/login" className="btn" style={{ background: 'var(--teal)', color: 'white' }}>
                                <Calendar size={18} />
                                Book Online
                            </Link>
                            <a href="tel:555-123-4567" className="btn" style={{ background: 'white', color: 'var(--navy)' }}>
                                <Phone size={18} />
                                Call (555) 123-4567
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ background: 'var(--gray-900)', color: 'white', padding: '3rem 0 1.5rem' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '3rem',
                        marginBottom: '3rem'
                    }}>
                        <div>
                            <h4 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.25rem' }}>
                                DentalCare+
                            </h4>
                            <p style={{ color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.7' }}>
                                Quality dental care for you and your family in a comfortable, modern setting.
                            </p>
                        </div>
                        <div>
                            <h5 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h5>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <a href="#about" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>About Dr. Smith</a>
                                <a href="#services" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Services</a>
                                <a href="#testimonials" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Testimonials</a>
                                <Link to="/login" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Patient Portal</Link>
                            </div>
                        </div>
                        <div>
                            <h5 style={{ color: 'white', marginBottom: '1rem' }}>Contact</h5>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                                <div style={{ display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                                    <MapPin size={18} style={{ marginTop: '0.25rem', flexShrink: 0 }} />
                                    <span>123 Medical Plaza, Suite 200<br />Beverly Hills, CA 90210</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Phone size={18} />
                                    <span>(555) 123-4567</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Clock size={18} />
                                    <span>Mon-Fri: 8am-6pm</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{
                        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                        paddingTop: '1.5rem',
                        textAlign: 'center',
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '0.9375rem'
                    }}>
                        <p>&copy; 2026 DentalCare+. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
