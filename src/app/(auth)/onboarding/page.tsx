'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './onboarding.module.css';

export const dynamic = 'force-dynamic';

const steps = [
    {
        id: 'editor',
        title: 'Collaborative Code Editor',
        description: 'Write code together in real-time with multiple cursors, syntax highlighting, and intelligent auto-completion.',
        icon: '{ }',
        highlight: 'Multiple developers can edit the same file simultaneously',
    },
    {
        id: 'terminal',
        title: 'Independent Terminal',
        description: 'Run commands, install packages, and execute scripts directly in your browser with full terminal access.',
        icon: '>_',
        highlight: 'No setup required - just start coding',
    },
    {
        id: 'run',
        title: 'In-Browser Execution',
        description: 'Run your code instantly without leaving the platform. Support for 50+ programming languages.',
        icon: '▶',
        highlight: 'Real-time output streaming and error highlighting',
    },
    {
        id: 'chat',
        title: 'Integrated Communication',
        description: 'Chat with your team, share code snippets, and even hop on voice calls without switching apps.',
        icon: '💬',
        highlight: 'Everything in one workspace',
    },
    {
        id: 'tasks',
        title: 'Task Management',
        description: 'Organize your work with Kanban boards, track bugs, assign tasks, and monitor progress.',
        icon: '☑',
        highlight: 'Stay organized without external tools',
    },
    {
        id: 'docs',
        title: 'AI-Assisted Documentation',
        description: 'Generate beautiful documentation with AI assistance. Templates, live preview, and easy export.',
        icon: '📄',
        highlight: 'Create docs in minutes, not hours',
    },
];

export default function OnboardingPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const router = useRouter();

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            router.push('/workspace');
        }
    };

    const handleSkip = () => {
        router.push('/workspace');
    };

    const step = steps[currentStep];

    return (
        <div className={styles.onboarding}>
            {/* Background Effects */}
            <div className={styles.bgGradient} />
            <div className={styles.bgGrid} />
            <div className={styles.glowOrb} />

            <div className={styles.container}>
                {/* Skip Button */}
                <button className={styles.skipBtn} onClick={handleSkip}>
                    Skip tour
                </button>

                {/* Progress */}
                <div className={styles.progress}>
                    {steps.map((_, index) => (
                        <div
                            key={index}
                            className={`${styles.progressDot} ${index === currentStep ? styles.active : ''} ${index < currentStep ? styles.completed : ''}`}
                        />
                    ))}
                </div>

                {/* Content Card */}
                <div className={styles.card} key={step.id}>
                    <div className={styles.iconWrapper}>
                        <span className={styles.icon}>{step.icon}</span>
                    </div>

                    <h1 className={styles.title}>{step.title}</h1>
                    <p className={styles.description}>{step.description}</p>

                    <div className={styles.highlight}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                        {step.highlight}
                    </div>

                    {/* Navigation */}
                    <div className={styles.navigation}>
                        {currentStep > 0 && (
                            <button
                                className={styles.backBtn}
                                onClick={() => setCurrentStep(currentStep - 1)}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                                Back
                            </button>
                        )}
                        <button className={`btn btn-primary ${styles.nextBtn}`} onClick={handleNext}>
                            {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>

                    {/* Step Counter */}
                    <p className={styles.stepCounter}>
                        Step {currentStep + 1} of {steps.length}
                    </p>
                </div>

                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>{'{ }'}</span>
                    <span className={styles.logoText}>CollabCode</span>
                </Link>
            </div>
        </div>
    );
}
