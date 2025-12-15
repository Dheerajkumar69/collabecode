import styles from './HowItWorks.module.css';

const steps = [
    {
        number: '01',
        title: 'Create a Workspace',
        description: 'Start a new project or import an existing repository. Set up your environment in seconds.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'Invite Collaborators',
        description: 'Add team members, assign roles, and set permissions. Everyone gets access instantly.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
        ),
    },
    {
        number: '03',
        title: 'Code, Run & Communicate',
        description: 'Write code together in real-time, run it instantly, and discuss via integrated chat.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
    },
    {
        number: '04',
        title: 'Manage, Document & Ship',
        description: 'Track tasks, generate documentation, and deploy your project — all from one place.',
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        ),
    },
];

export default function HowItWorks() {
    return (
        <section className={styles.howItWorks}>
            <div className="container">
                <div className={styles.header}>
                    <span className={styles.badge}>How It Works</span>
                    <h2 className={styles.title}>
                        Get started in <span className="text-gradient">4 simple steps</span>
                    </h2>
                    <p className={styles.subtitle}>
                        From zero to productive in minutes. No complex setup required.
                    </p>
                </div>

                <div className={styles.steps}>
                    {steps.map((step, index) => (
                        <div key={index} className={styles.step}>
                            <div className={styles.stepNumber}>{step.number}</div>
                            <div className={styles.stepIcon}>{step.icon}</div>
                            <h3 className={styles.stepTitle}>{step.title}</h3>
                            <p className={styles.stepDescription}>{step.description}</p>
                            {index < steps.length - 1 && <div className={styles.connector} />}
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <a href="/signup" className="btn btn-primary btn-lg">
                        Start Your First Workspace
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
