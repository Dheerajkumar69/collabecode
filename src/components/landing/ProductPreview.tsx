'use client';

import { useState } from 'react';
import styles from './ProductPreview.module.css';

const modules = [
    { id: 'editor', name: 'Code Editor', icon: '{ }' },
    { id: 'terminal', name: 'Terminal', icon: '>' },
    { id: 'output', name: 'Output', icon: '▶' },
    { id: 'chat', name: 'Chat', icon: '💬' },
    { id: 'tasks', name: 'Tasks', icon: '☑' },
    { id: 'docs', name: 'Docs', icon: '📄' },
];

export default function ProductPreview() {
    const [activeModule, setActiveModule] = useState('editor');

    return (
        <section className={styles.preview} id="demo">
            <div className="container">
                <div className={styles.header}>
                    <span className={styles.badge}>Interactive Demo</span>
                    <h2 className={styles.title}>
                        See it <span className="text-gradient">in action</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Experience the power of a unified workspace. Click below to explore each module.
                    </p>
                </div>

                {/* Module Selector */}
                <div className={styles.moduleTabs}>
                    {modules.map((module) => (
                        <button
                            key={module.id}
                            className={`${styles.moduleTab} ${activeModule === module.id ? styles.active : ''}`}
                            onClick={() => setActiveModule(module.id)}
                        >
                            <span className={styles.moduleIcon}>{module.icon}</span>
                            <span className={styles.moduleName}>{module.name}</span>
                        </button>
                    ))}
                </div>

                {/* Preview Window */}
                <div className={styles.previewWindow}>
                    <div className={styles.windowHeader}>
                        <div className={styles.windowDots}>
                            <span className={styles.dotRed} />
                            <span className={styles.dotYellow} />
                            <span className={styles.dotGreen} />
                        </div>
                        <div className={styles.windowTitle}>CollabCode — my-project</div>
                        <div className={styles.windowActions}>
                            <span className={styles.user}>
                                <span className={styles.avatar} style={{ background: '#6366f1' }}>A</span>
                                <span className={styles.avatar} style={{ background: '#06b6d4' }}>B</span>
                                <span className={styles.avatar} style={{ background: '#22c55e' }}>C</span>
                            </span>
                        </div>
                    </div>

                    <div className={styles.windowBody}>
                        {/* Left Sidebar - File Explorer */}
                        <div className={styles.sidebar}>
                            <div className={styles.sidebarHeader}>EXPLORER</div>
                            <div className={styles.fileTree}>
                                <div className={styles.folder}>📁 src</div>
                                <div className={styles.file}>   📄 index.tsx</div>
                                <div className={styles.file}>   📄 App.tsx</div>
                                <div className={styles.file}>   📄 styles.css</div>
                                <div className={styles.folder}>📁 components</div>
                                <div className={styles.file}>📄 package.json</div>
                            </div>
                        </div>

                        {/* Main Content Area */}
                        <div className={styles.mainContent}>
                            {activeModule === 'editor' && (
                                <div className={styles.editor}>
                                    <div className={styles.editorTabs}>
                                        <span className={`${styles.editorTab} ${styles.activeTab}`}>App.tsx</span>
                                        <span className={styles.editorTab}>index.tsx</span>
                                    </div>
                                    <div className={styles.editorContent}>
                                        <div className={styles.lineNumbers}>
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                                                <span key={n}>{n}</span>
                                            ))}
                                        </div>
                                        <div className={styles.code}>
                                            <div><span className={styles.keyword}>import</span> React <span className={styles.keyword}>from</span> <span className={styles.string}>'react'</span>;</div>
                                            <div><span className={styles.keyword}>import</span> {'{}'} Header {'}'} <span className={styles.keyword}>from</span> <span className={styles.string}>'./components'</span>;</div>
                                            <div></div>
                                            <div><span className={styles.keyword}>export default function</span> <span className={styles.function}>App</span>() {'{'}</div>
                                            <div>  <span className={styles.keyword}>return</span> (</div>
                                            <div>    {'<'}<span className={styles.tag}>div</span> className=<span className={styles.string}>"app"</span>{'>'}</div>
                                            <div>      {'<'}<span className={styles.tag}>Header</span> /{'>'}</div>
                                            <div>      {'<'}<span className={styles.tag}>main</span>{'>'}Hello World{'<'}/<span className={styles.tag}>main</span>{'>'}</div>
                                            <div>    {'<'}/<span className={styles.tag}>div</span>{'>'}</div>
                                            <div>  );</div>
                                        </div>
                                        {/* Cursors */}
                                        <div className={styles.cursor} style={{ top: '80px', left: '200px', borderColor: '#6366f1' }}>
                                            <span className={styles.cursorLabel} style={{ background: '#6366f1' }}>Alice</span>
                                        </div>
                                        <div className={styles.cursor} style={{ top: '140px', left: '150px', borderColor: '#06b6d4' }}>
                                            <span className={styles.cursorLabel} style={{ background: '#06b6d4' }}>Bob</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeModule === 'terminal' && (
                                <div className={styles.terminal}>
                                    <div className={styles.terminalContent}>
                                        <div className={styles.termLine}><span className={styles.prompt}>~/project $</span> npm install</div>
                                        <div className={styles.termLine}>added 356 packages in 2m</div>
                                        <div className={styles.termLine}><span className={styles.prompt}>~/project $</span> npm run dev</div>
                                        <div className={styles.termLine}><span className={styles.success}>✓</span> Ready in 1.2s</div>
                                        <div className={styles.termLine}><span className={styles.info}>▶</span> Local: http://localhost:3000</div>
                                        <div className={styles.termLine}><span className={styles.prompt}>~/project $</span> <span className={styles.cursorBlink}>_</span></div>
                                    </div>
                                </div>
                            )}

                            {activeModule === 'output' && (
                                <div className={styles.output}>
                                    <div className={styles.outputHeader}>
                                        <span className={styles.runBtn}>▶ Run</span>
                                        <span className={styles.langBadge}>Node.js v18</span>
                                    </div>
                                    <div className={styles.outputContent}>
                                        <div className={styles.outputLine}><span className={styles.success}>✓</span> Compilation successful</div>
                                        <div className={styles.outputLine}>Hello World</div>
                                        <div className={styles.outputLine}>Server running on port 3000</div>
                                        <div className={styles.outputLine}><span className={styles.info}>ℹ</span> Watching for changes...</div>
                                    </div>
                                </div>
                            )}

                            {activeModule === 'chat' && (
                                <div className={styles.chat}>
                                    <div className={styles.chatMessages}>
                                        <div className={styles.message}>
                                            <span className={styles.msgAvatar} style={{ background: '#6366f1' }}>A</span>
                                            <div className={styles.msgContent}>
                                                <span className={styles.msgName}>Alice</span>
                                                <p>Hey, can you check the header component?</p>
                                            </div>
                                        </div>
                                        <div className={styles.message}>
                                            <span className={styles.msgAvatar} style={{ background: '#06b6d4' }}>B</span>
                                            <div className={styles.msgContent}>
                                                <span className={styles.msgName}>Bob</span>
                                                <p>Sure! I see the issue, fixing it now 🔧</p>
                                            </div>
                                        </div>
                                        <div className={styles.codeBlock}>
                                            <code>{'<Header title="My App" />'}</code>
                                        </div>
                                    </div>
                                    <div className={styles.chatInput}>
                                        <input type="text" placeholder="Type a message..." />
                                    </div>
                                </div>
                            )}

                            {activeModule === 'tasks' && (
                                <div className={styles.tasks}>
                                    <div className={styles.column}>
                                        <div className={styles.columnHeader}>To Do</div>
                                        <div className={styles.taskCard}>
                                            <span className={styles.taskPriority} style={{ background: '#ef4444' }} />
                                            Fix login bug
                                        </div>
                                        <div className={styles.taskCard}>
                                            <span className={styles.taskPriority} style={{ background: '#f59e0b' }} />
                                            Add dark mode
                                        </div>
                                    </div>
                                    <div className={styles.column}>
                                        <div className={styles.columnHeader}>In Progress</div>
                                        <div className={styles.taskCard}>
                                            <span className={styles.taskPriority} style={{ background: '#6366f1' }} />
                                            Update header
                                        </div>
                                    </div>
                                    <div className={styles.column}>
                                        <div className={styles.columnHeader}>Done</div>
                                        <div className={styles.taskCard}>
                                            <span className={styles.taskPriority} style={{ background: '#22c55e' }} />
                                            Setup project
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeModule === 'docs' && (
                                <div className={styles.docs}>
                                    <div className={styles.docsNav}>
                                        <div className={styles.docItem}>📖 Getting Started</div>
                                        <div className={`${styles.docItem} ${styles.activeDoc}`}>📖 API Reference</div>
                                        <div className={styles.docItem}>📖 Components</div>
                                    </div>
                                    <div className={styles.docsContent}>
                                        <h3>API Reference</h3>
                                        <p>Complete API documentation for your project...</p>
                                        <div className={styles.aiBtn}>
                                            <span>✨</span> Generate with AI
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Panel */}
                        <div className={styles.rightPanel}>
                            <div className={styles.panelHeader}>COLLABORATORS</div>
                            <div className={styles.collaborator}>
                                <span className={styles.collabAvatar} style={{ background: '#6366f1' }}>A</span>
                                <span className={styles.collabName}>Alice</span>
                                <span className={styles.online} />
                            </div>
                            <div className={styles.collaborator}>
                                <span className={styles.collabAvatar} style={{ background: '#06b6d4' }}>B</span>
                                <span className={styles.collabName}>Bob</span>
                                <span className={styles.online} />
                            </div>
                            <div className={styles.collaborator}>
                                <span className={styles.collabAvatar} style={{ background: '#22c55e' }}>C</span>
                                <span className={styles.collabName}>Carol</span>
                                <span className={styles.away} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
