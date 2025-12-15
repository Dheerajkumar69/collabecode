'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './TopBar.module.css';

interface TopBarProps {
    workspaceName?: string;
    onRunCode?: () => void;
    isRunning?: boolean;
}

export default function TopBar({
    workspaceName = 'my-project',
    onRunCode,
    isRunning = false
}: TopBarProps) {
    const [showInviteModal, setShowInviteModal] = useState(false);

    return (
        <header className={styles.topBar}>
            {/* Left Section */}
            <div className={styles.left}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>{'{ }'}</span>
                </Link>

                <div className={styles.divider} />

                <div className={styles.workspace}>
                    <span className={styles.workspaceName}>{workspaceName}</span>
                    <span className={styles.status}>
                        <span className={styles.statusDot} />
                        Connected
                    </span>
                </div>
            </div>

            {/* Center Section */}
            <div className={styles.center}>
                <button
                    className={`${styles.runBtn} ${isRunning ? styles.running : ''}`}
                    onClick={onRunCode}
                    disabled={isRunning}
                >
                    {isRunning ? (
                        <>
                            <span className={styles.stopIcon} />
                            Stop
                        </>
                    ) : (
                        <>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="5 3 19 12 5 21 5 3" />
                            </svg>
                            Run
                        </>
                    )}
                </button>

                <select className={styles.languageSelect} defaultValue="javascript">
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                    <option value="go">Go</option>
                    <option value="rust">Rust</option>
                </select>
            </div>

            {/* Right Section */}
            <div className={styles.right}>
                <button
                    className={styles.inviteBtn}
                    onClick={() => setShowInviteModal(true)}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="8.5" cy="7" r="4" />
                        <line x1="20" y1="8" x2="20" y2="14" />
                        <line x1="23" y1="11" x2="17" y2="11" />
                    </svg>
                    Invite
                </button>

                <div className={styles.collaborators}>
                    <div className={styles.avatar} style={{ background: '#6366f1' }}>A</div>
                    <div className={styles.avatar} style={{ background: '#06b6d4' }}>B</div>
                    <div className={styles.avatar} style={{ background: '#22c55e' }}>C</div>
                </div>

                <button className={styles.settingsBtn}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                </button>
            </div>

            {/* Invite Modal */}
            {showInviteModal && (
                <div className={styles.modalOverlay} onClick={() => setShowInviteModal(false)}>
                    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <h3>Invite Collaborators</h3>
                            <button className={styles.closeBtn} onClick={() => setShowInviteModal(false)}>×</button>
                        </div>
                        <div className={styles.modalBody}>
                            <input
                                type="email"
                                placeholder="Enter email address"
                                className={styles.inviteInput}
                            />
                            <button className="btn btn-primary">Send Invite</button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
