'use client';

import { useState, useEffect } from 'react';
import styles from './Notifications.module.css';

interface Notification {
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
}

const STORAGE_KEY = 'collabcode-notifications';

const defaultNotifications: Notification[] = [
    {
        id: '1',
        type: 'info',
        title: 'Welcome to CollabCode!',
        message: 'Start by exploring the file tree and running some code.',
        timestamp: new Date(Date.now() - 3600000),
        read: false,
    },
    {
        id: '2',
        type: 'success',
        title: 'Code Execution Ready',
        message: 'Piston API is connected. Try running JavaScript or Python!',
        timestamp: new Date(Date.now() - 1800000),
        read: false,
    },
    {
        id: '3',
        type: 'warning',
        title: 'Firebase Not Connected',
        message: 'Add your Firebase credentials to enable real authentication.',
        timestamp: new Date(Date.now() - 900000),
        read: true,
    },
];

const icons = {
    info: '💡',
    success: '✅',
    warning: '⚠️',
    error: '❌',
};

export default function NotificationsPanel() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setNotifications(parsed.map((n: Notification) => ({
                    ...n,
                    timestamp: new Date(n.timestamp),
                })));
            } catch {
                setNotifications(defaultNotifications);
            }
        } else {
            setNotifications(defaultNotifications);
        }
    }, []);

    useEffect(() => {
        if (notifications.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
        }
    }, [notifications]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id: string) => {
        setNotifications(prev =>
            prev.map(n => (n.id === id ? { ...n, read: true } : n))
        );
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const formatTime = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);

        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return date.toLocaleDateString();
    };

    return (
        <div className={styles.notifications}>
            <button
                className={styles.bellBtn}
                onClick={() => setIsOpen(!isOpen)}
                title="Notifications"
            >
                🔔
                {unreadCount > 0 && (
                    <span className={styles.badge}>{unreadCount}</span>
                )}
            </button>

            {isOpen && (
                <>
                    <div className={styles.overlay} onClick={() => setIsOpen(false)} />
                    <div className={styles.dropdown}>
                        <div className={styles.header}>
                            <h3>Notifications</h3>
                            <div className={styles.actions}>
                                <button onClick={markAllAsRead}>Mark all read</button>
                                <button onClick={clearAll}>Clear all</button>
                            </div>
                        </div>

                        <div className={styles.list}>
                            {notifications.length === 0 ? (
                                <div className={styles.empty}>
                                    <span>🔕</span>
                                    <p>No notifications</p>
                                </div>
                            ) : (
                                notifications.map(notification => (
                                    <div
                                        key={notification.id}
                                        className={`${styles.item} ${!notification.read ? styles.unread : ''}`}
                                        onClick={() => markAsRead(notification.id)}
                                    >
                                        <span className={styles.icon}>{icons[notification.type]}</span>
                                        <div className={styles.content}>
                                            <span className={styles.title}>{notification.title}</span>
                                            <p className={styles.message}>{notification.message}</p>
                                            <span className={styles.time}>{formatTime(notification.timestamp)}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
