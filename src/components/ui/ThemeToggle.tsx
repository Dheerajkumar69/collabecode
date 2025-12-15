'use client';

import { useTheme } from '@/contexts/ThemeContext';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className={styles.toggle}
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-label="Toggle theme"
        >
            <span className={`${styles.icon} ${theme === 'dark' ? styles.active : ''}`}>
                🌙
            </span>
            <span className={`${styles.icon} ${theme === 'light' ? styles.active : ''}`}>
                ☀️
            </span>
            <span
                className={styles.slider}
                style={{ transform: theme === 'light' ? 'translateX(24px)' : 'translateX(0)' }}
            />
        </button>
    );
}
