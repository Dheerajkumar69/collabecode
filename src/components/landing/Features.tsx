'use client';

import styles from './Features.module.css';

const features = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        title: 'Real-Time Multi-User Coding',
        description: 'Write code together with multiple cursors, live typing indicators, and instant synchronization. See exactly what your team is working on.',
        color: 'primary',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
        ),
        title: 'In-Browser Code Execution',
        description: 'Run compiled and interpreted languages directly in your browser. Get real-time output streaming and error highlighting linked to your code.',
        color: 'accent',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
        ),
        title: 'Independent Project Terminal',
        description: 'Full terminal access for your project. Install dependencies, run scripts, navigate files, and manage long-running processes.',
        color: 'success',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        ),
        title: 'Integrated Chat & Voice',
        description: 'Project-based channels, threaded messages, code block support, and voice rooms. Communicate without switching apps.',
        color: 'warning',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
        ),
        title: 'Task & Bug Management',
        description: 'Kanban-style boards with drag-and-drop cards, assignments, due dates, and status tracking. Keep your team organized.',
        color: 'error',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
        ),
        title: 'AI-Assisted Documentation',
        description: 'Generate documentation effortlessly with AI assistance. Structured templates, live preview, and easy export.',
        color: 'primary',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
        ),
        title: 'Secure Collaboration',
        description: 'Role-based permissions, workspace-level access control, and secure execution environments. Your code is protected.',
        color: 'accent',
    },
];

export default function Features() {
    return (
        <section className={styles.features} id="features">
            <div className="container">
                <div className={styles.header}>
                    <span className={styles.badge}>Features</span>
                    <h2 className={styles.title}>
                        Everything you need, <span className="text-gradient">all in one place</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Stop switching between tools. CollabCode brings together the power of an IDE,
                        communication platform, and project management — unified.
                    </p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`${styles.card} ${styles[`card${feature.color}`]}`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className={`${styles.icon} ${styles[`icon${feature.color}`]}`}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
