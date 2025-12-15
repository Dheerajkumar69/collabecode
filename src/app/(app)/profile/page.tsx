'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './profile.module.css';

interface UserProfile {
    name: string;
    email: string;
    bio: string;
    avatar: string;
    role: string;
    joinedDate: string;
}

const STORAGE_KEY = 'collabcode-profile';

const defaultProfile: UserProfile = {
    name: 'Demo User',
    email: 'demo@collabcode.dev',
    bio: 'Full-stack developer passionate about collaborative coding.',
    avatar: 'D',
    role: 'Developer',
    joinedDate: new Date().toISOString(),
};

export default function ProfilePage() {
    const [profile, setProfile] = useState<UserProfile>(defaultProfile);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(defaultProfile);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setProfile(parsed);
                setFormData(parsed);
            } catch {
                // Use default
            }
        }
    }, []);

    const handleSave = () => {
        setProfile(formData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
        setIsEditing(false);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    const handleChange = (field: keyof UserProfile, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className={styles.profilePage}>
            <div className={styles.container}>
                <Link href="/workspace/demo" className={styles.backLink}>
                    ← Back to Workspace
                </Link>

                <div className={styles.card}>
                    <div className={styles.header}>
                        <div className={styles.avatarLarge}>
                            {profile.avatar}
                        </div>
                        <div>
                            <h1 className={styles.name}>{profile.name}</h1>
                            <p className={styles.role}>{profile.role}</p>
                        </div>
                        <button
                            className={styles.editBtn}
                            onClick={() => setIsEditing(!isEditing)}
                        >
                            {isEditing ? 'Cancel' : 'Edit Profile'}
                        </button>
                    </div>

                    {isSaved && (
                        <div className={styles.savedMessage}>
                            ✓ Profile saved successfully!
                        </div>
                    )}

                    <div className={styles.content}>
                        {isEditing ? (
                            <div className={styles.form}>
                                <div className={styles.formGroup}>
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Role</label>
                                    <input
                                        type="text"
                                        value={formData.role}
                                        onChange={(e) => handleChange('role', e.target.value)}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Bio</label>
                                    <textarea
                                        value={formData.bio}
                                        onChange={(e) => handleChange('bio', e.target.value)}
                                        rows={3}
                                    />
                                </div>
                                <button className={styles.saveBtn} onClick={handleSave}>
                                    Save Changes
                                </button>
                            </div>
                        ) : (
                            <div className={styles.info}>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Email</span>
                                    <span className={styles.value}>{profile.email}</span>
                                </div>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Bio</span>
                                    <span className={styles.value}>{profile.bio}</span>
                                </div>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Member since</span>
                                    <span className={styles.value}>
                                        {new Date(profile.joinedDate).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>12</span>
                            <span className={styles.statLabel}>Projects</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>48</span>
                            <span className={styles.statLabel}>Commits</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>156</span>
                            <span className={styles.statLabel}>Hours Coded</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
