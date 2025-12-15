'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './settings.module.css';

interface Settings {
    editorFontSize: number;
    editorTabSize: number;
    autoSave: boolean;
    autoSaveDelay: number;
    notifications: boolean;
    soundEffects: boolean;
    keyboardShortcuts: boolean;
}

const STORAGE_KEY = 'collabcode-settings';

const defaultSettings: Settings = {
    editorFontSize: 14,
    editorTabSize: 2,
    autoSave: true,
    autoSaveDelay: 1000,
    notifications: true,
    soundEffects: false,
    keyboardShortcuts: true,
};

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const [settings, setSettings] = useState<Settings>(defaultSettings);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setSettings(JSON.parse(saved));
            } catch {
                // Use default
            }
        }
    }, []);

    const handleChange = (key: keyof Settings, value: number | boolean) => {
        const newSettings = { ...settings, [key]: value };
        setSettings(newSettings);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 1500);
    };

    return (
        <div className={styles.settingsPage}>
            <div className={styles.container}>
                <Link href="/workspace/demo" className={styles.backLink}>
                    ← Back to Workspace
                </Link>

                <h1 className={styles.title}>Settings</h1>

                {isSaved && (
                    <div className={styles.savedMessage}>
                        ✓ Settings saved
                    </div>
                )}

                {/* Appearance */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Appearance</h2>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Theme</span>
                            <span className={styles.settingDesc}>Choose your color theme</span>
                        </div>
                        <div className={styles.themeButtons}>
                            <button
                                className={`${styles.themeBtn} ${theme === 'dark' ? styles.active : ''}`}
                                onClick={() => setTheme('dark')}
                            >
                                🌙 Dark
                            </button>
                            <button
                                className={`${styles.themeBtn} ${theme === 'light' ? styles.active : ''}`}
                                onClick={() => setTheme('light')}
                            >
                                ☀️ Light
                            </button>
                        </div>
                    </div>
                </div>

                {/* Editor */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Editor</h2>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Font Size</span>
                            <span className={styles.settingDesc}>Editor font size in pixels</span>
                        </div>
                        <select
                            value={settings.editorFontSize}
                            onChange={(e) => handleChange('editorFontSize', parseInt(e.target.value))}
                            className={styles.select}
                        >
                            <option value={12}>12px</option>
                            <option value={14}>14px</option>
                            <option value={16}>16px</option>
                            <option value={18}>18px</option>
                            <option value={20}>20px</option>
                        </select>
                    </div>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Tab Size</span>
                            <span className={styles.settingDesc}>Number of spaces per tab</span>
                        </div>
                        <select
                            value={settings.editorTabSize}
                            onChange={(e) => handleChange('editorTabSize', parseInt(e.target.value))}
                            className={styles.select}
                        >
                            <option value={2}>2 spaces</option>
                            <option value={4}>4 spaces</option>
                        </select>
                    </div>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Auto Save</span>
                            <span className={styles.settingDesc}>Automatically save changes</span>
                        </div>
                        <label className={styles.toggle}>
                            <input
                                type="checkbox"
                                checked={settings.autoSave}
                                onChange={(e) => handleChange('autoSave', e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>

                {/* Preferences */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Preferences</h2>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Notifications</span>
                            <span className={styles.settingDesc}>Enable desktop notifications</span>
                        </div>
                        <label className={styles.toggle}>
                            <input
                                type="checkbox"
                                checked={settings.notifications}
                                onChange={(e) => handleChange('notifications', e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Sound Effects</span>
                            <span className={styles.settingDesc}>Play sounds for actions</span>
                        </div>
                        <label className={styles.toggle}>
                            <input
                                type="checkbox"
                                checked={settings.soundEffects}
                                onChange={(e) => handleChange('soundEffects', e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Keyboard Shortcuts</span>
                            <span className={styles.settingDesc}>Enable keyboard shortcuts</span>
                        </div>
                        <label className={styles.toggle}>
                            <input
                                type="checkbox"
                                checked={settings.keyboardShortcuts}
                                onChange={(e) => handleChange('keyboardShortcuts', e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle} style={{ color: 'var(--color-error-400)' }}>
                        Danger Zone
                    </h2>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <span className={styles.settingName}>Clear Local Data</span>
                            <span className={styles.settingDesc}>Delete all saved data from this browser</span>
                        </div>
                        <button
                            className={styles.dangerBtn}
                            onClick={() => {
                                if (confirm('Are you sure? This will delete all local data.')) {
                                    localStorage.clear();
                                    window.location.reload();
                                }
                            }}
                        >
                            Clear Data
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
