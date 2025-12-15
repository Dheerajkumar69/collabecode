import styles from './UseCases.module.css';

const useCases = [
    {
        icon: '🎓',
        title: 'Student Project Teams',
        description: 'Collaborate on assignments, share code in real-time, and learn together without the hassle of setting up development environments.',
        color: '#6366f1',
    },
    {
        icon: '🚀',
        title: 'Remote Startups',
        description: 'Ship faster with your distributed team. Code, communicate, and coordinate without switching between a dozen different tools.',
        color: '#06b6d4',
    },
    {
        icon: '⚡',
        title: 'Hackathons',
        description: 'Perfect for time-boxed events. Get started instantly, code together, and demo your project — all from one platform.',
        color: '#f59e0b',
    },
    {
        icon: '🌐',
        title: 'Open Source Teams',
        description: 'Onboard contributors quickly, review code collaboratively, and maintain documentation all in one integrated workspace.',
        color: '#22c55e',
    },
    {
        icon: '👨‍🏫',
        title: 'Interview & Mentoring',
        description: 'Conduct technical interviews or mentoring sessions with live code editing, instant feedback, and recorded sessions.',
        color: '#ec4899',
    },
];

export default function UseCases() {
    return (
        <section className={styles.useCases}>
            <div className="container">
                <div className={styles.header}>
                    <span className={styles.badge}>Use Cases</span>
                    <h2 className={styles.title}>
                        Built for <span className="text-gradient">every team</span>
                    </h2>
                    <p className={styles.subtitle}>
                        From students to startups, CollabCode adapts to how your team works.
                    </p>
                </div>

                <div className={styles.grid}>
                    {useCases.map((useCase, index) => (
                        <div
                            key={index}
                            className={styles.card}
                            style={{ '--accent-color': useCase.color } as React.CSSProperties}
                        >
                            <div className={styles.iconWrapper}>
                                <span className={styles.icon}>{useCase.icon}</span>
                            </div>
                            <h3 className={styles.cardTitle}>{useCase.title}</h3>
                            <p className={styles.cardDescription}>{useCase.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
