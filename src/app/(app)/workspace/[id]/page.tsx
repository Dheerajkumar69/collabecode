'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { TopBar, Sidebar, ResizablePanel } from '@/components/layout';
import styles from './workspace.module.css';

// Dynamically import Monaco to avoid SSR issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

// File system with actual content
interface FileNode {
    id: string;
    name: string;
    type: 'file' | 'folder';
    content?: string;
    language?: string;
    children?: FileNode[];
}

const initialFileSystem: FileNode[] = [
    {
        id: '1',
        name: 'src',
        type: 'folder',
        children: [
            {
                id: '2',
                name: 'components',
                type: 'folder',
                children: [
                    {
                        id: '3',
                        name: 'Header.tsx',
                        type: 'file',
                        language: 'typescript',
                        content: `import React from 'react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
    </header>
  );
}`,
                    },
                    {
                        id: '4',
                        name: 'Footer.tsx',
                        type: 'file',
                        language: 'typescript',
                        content: `import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2024 CollabCode. All rights reserved.</p>
    </footer>
  );
}`,
                    },
                ],
            },
            {
                id: '5',
                name: 'app',
                type: 'folder',
                children: [
                    {
                        id: '6',
                        name: 'page.tsx',
                        type: 'file',
                        language: 'typescript',
                        content: `import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <div className="container">
      <Header title="Welcome to CollabCode" />
      <main>
        <h2>Start Building Amazing Things</h2>
        <p>This is your collaborative workspace.</p>
      </main>
      <Footer />
    </div>
  );
}`,
                    },
                    {
                        id: '7',
                        name: 'layout.tsx',
                        type: 'file',
                        language: 'typescript',
                        content: `export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`,
                    },
                ],
            },
        ],
    },
    {
        id: '8',
        name: 'index.js',
        type: 'file',
        language: 'javascript',
        content: `// Entry point - Try running this!
console.log("Hello from CollabCode!");
console.log("Welcome to real-time collaboration.");

const add = (a, b) => a + b;
console.log("2 + 3 =", add(2, 3));

for (let i = 1; i <= 5; i++) {
  console.log(\`Count: \${i}\`);
}

console.log("Execution complete!");`,
    },
    {
        id: '9',
        name: 'main.py',
        type: 'file',
        language: 'python',
        content: `# Python example - Try running this!
print("Hello from Python!")

def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print("Fibonacci sequence:")
for i in range(10):
    print(f"fib({i}) = {fibonacci(i)}")

print("Done!")`,
    },
    {
        id: '10',
        name: 'package.json',
        type: 'file',
        language: 'json',
        content: `{
  "name": "my-project",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "react": "^18.2.0",
    "next": "^14.0.0"
  }
}`,
    },
    {
        id: '11',
        name: 'README.md',
        type: 'file',
        language: 'markdown',
        content: `# My Project

Welcome to the CollabCode workspace!

## Getting Started

1. Click on files in the explorer to open them
2. Edit code in the Monaco editor
3. Click **Run** to execute JavaScript or Python
4. Chat with your team in real-time
5. Manage tasks on the Kanban board

## Features

- Real-time collaborative editing
- In-browser code execution
- Integrated chat
- Task management
`,
    },
];

// Chat message type
interface ChatMessage {
    id: string;
    sender: string;
    avatar: string;
    color: string;
    text: string;
    timestamp: Date;
}

// Language mapping for Piston API
const languageMap: Record<string, { language: string; version: string }> = {
    javascript: { language: 'javascript', version: '18.15.0' },
    typescript: { language: 'typescript', version: '5.0.3' },
    python: { language: 'python', version: '3.10.0' },
    java: { language: 'java', version: '15.0.2' },
    cpp: { language: 'cpp', version: '10.2.0' },
    c: { language: 'c', version: '10.2.0' },
    go: { language: 'go', version: '1.16.2' },
    rust: { language: 'rust', version: '1.68.2' },
    ruby: { language: 'ruby', version: '3.0.1' },
    php: { language: 'php', version: '8.2.3' },
};

function findFileById(nodes: FileNode[], id: string): FileNode | null {
    for (const node of nodes) {
        if (node.id === id) return node;
        if (node.children) {
            const found = findFileById(node.children, id);
            if (found) return found;
        }
    }
    return null;
}

function FileTreeItem({
    node,
    depth = 0,
    onFileClick,
    activeFileId
}: {
    node: FileNode;
    depth?: number;
    onFileClick: (file: FileNode) => void;
    activeFileId: string | null;
}) {
    const [isOpen, setIsOpen] = useState(depth < 2);

    const icon =
        node.type === 'folder'
            ? isOpen
                ? '📂'
                : '📁'
            : node.name.endsWith('.tsx') || node.name.endsWith('.ts')
                ? '⚛️'
                : node.name.endsWith('.js')
                    ? '🟨'
                    : node.name.endsWith('.py')
                        ? '🐍'
                        : node.name.endsWith('.css')
                            ? '🎨'
                            : node.name.endsWith('.json')
                                ? '📋'
                                : node.name.endsWith('.md')
                                    ? '📝'
                                    : '📄';

    const handleClick = () => {
        if (node.type === 'folder') {
            setIsOpen(!isOpen);
        } else {
            onFileClick(node);
        }
    };

    return (
        <div className={styles.fileItem}>
            <div
                className={`${styles.fileName} ${node.id === activeFileId ? styles.activeFile : ''}`}
                style={{ paddingLeft: `${depth * 16 + 8}px` }}
                onClick={handleClick}
            >
                <span className={styles.fileIcon}>{icon}</span>
                {node.name}
            </div>
            {node.type === 'folder' &&
                isOpen &&
                node.children?.map((child) => (
                    <FileTreeItem
                        key={child.id}
                        node={child}
                        depth={depth + 1}
                        onFileClick={onFileClick}
                        activeFileId={activeFileId}
                    />
                ))}
        </div>
    );
}

export default function WorkspacePage() {
    const [activeTab, setActiveTab] = useState('files');
    const [fileSystem, setFileSystem] = useState<FileNode[]>(initialFileSystem);
    const [openFiles, setOpenFiles] = useState<FileNode[]>([]);
    const [activeFile, setActiveFile] = useState<FileNode | null>(null);
    const [isRunning, setIsRunning] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState('javascript');
    const [terminalOutput, setTerminalOutput] = useState<string[]>([
        '$ Welcome to CollabCode Terminal',
        '$ Click "Run" to execute your code',
        '',
    ]);

    // Chat state
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: '1',
            sender: 'Alice',
            avatar: 'A',
            color: '#6366f1',
            text: 'Hey team! Welcome to CollabCode 👋',
            timestamp: new Date(Date.now() - 300000),
        },
        {
            id: '2',
            sender: 'Bob',
            avatar: 'B',
            color: '#06b6d4',
            text: 'This is awesome! Real-time chat works!',
            timestamp: new Date(Date.now() - 120000),
        },
    ]);
    const [newMessage, setNewMessage] = useState('');

    // Load saved state from localStorage
    useEffect(() => {
        const savedMessages = localStorage.getItem('collabcode-messages');
        if (savedMessages) {
            try {
                const parsed = JSON.parse(savedMessages);
                setMessages(parsed.map((m: ChatMessage) => ({
                    ...m,
                    timestamp: new Date(m.timestamp)
                })));
            } catch (e) {
                console.error('Failed to load messages:', e);
            }
        }
    }, []);

    // Save messages to localStorage
    useEffect(() => {
        localStorage.setItem('collabcode-messages', JSON.stringify(messages));
    }, [messages]);

    // Handle file click
    const handleFileClick = useCallback((file: FileNode) => {
        if (file.type === 'file') {
            // Add to open files if not already open
            if (!openFiles.find((f) => f.id === file.id)) {
                setOpenFiles((prev) => [...prev, file]);
            }
            setActiveFile(file);

            // Auto-detect language
            if (file.language) {
                const langKey = file.language === 'typescript' ? 'javascript' : file.language;
                if (languageMap[langKey]) {
                    setSelectedLanguage(langKey);
                }
            }
        }
    }, [openFiles]);

    // Handle editor content change
    const handleEditorChange = useCallback((value: string | undefined) => {
        if (activeFile && value !== undefined) {
            // Update file content in file system
            const updateFileContent = (nodes: FileNode[]): FileNode[] => {
                return nodes.map((node) => {
                    if (node.id === activeFile.id) {
                        return { ...node, content: value };
                    }
                    if (node.children) {
                        return { ...node, children: updateFileContent(node.children) };
                    }
                    return node;
                });
            };
            setFileSystem(updateFileContent(fileSystem));

            // Update in open files
            setOpenFiles((prev) =>
                prev.map((f) => (f.id === activeFile.id ? { ...f, content: value } : f))
            );
            setActiveFile((prev) => (prev ? { ...prev, content: value } : null));
        }
    }, [activeFile, fileSystem]);

    // Handle tab close
    const handleTabClose = (fileId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setOpenFiles((prev) => prev.filter((f) => f.id !== fileId));
        if (activeFile?.id === fileId) {
            const remaining = openFiles.filter((f) => f.id !== fileId);
            setActiveFile(remaining.length > 0 ? remaining[remaining.length - 1] : null);
        }
    };

    // Run code using Piston API
    const handleRunCode = async () => {
        if (!activeFile?.content) {
            setTerminalOutput((prev) => [...prev, '$ No file selected or file is empty', '']);
            return;
        }

        setIsRunning(true);
        setTerminalOutput((prev) => [
            ...prev,
            `$ Running ${activeFile.name}...`,
            '',
        ]);

        const langConfig = languageMap[selectedLanguage];
        if (!langConfig) {
            setTerminalOutput((prev) => [
                ...prev,
                `✗ Language "${selectedLanguage}" not supported`,
                '',
            ]);
            setIsRunning(false);
            return;
        }

        try {
            const response = await fetch('https://emkc.org/api/v2/piston/execute', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    language: langConfig.language,
                    version: langConfig.version,
                    files: [
                        {
                            name: activeFile.name,
                            content: activeFile.content,
                        },
                    ],
                }),
            });

            const result = await response.json();

            if (result.run) {
                const output = result.run.stdout || '';
                const stderr = result.run.stderr || '';

                if (output) {
                    setTerminalOutput((prev) => [
                        ...prev,
                        ...output.split('\n').filter((line: string) => line),
                    ]);
                }
                if (stderr) {
                    setTerminalOutput((prev) => [
                        ...prev,
                        `✗ Error:`,
                        ...stderr.split('\n').filter((line: string) => line),
                    ]);
                }
                if (!output && !stderr) {
                    setTerminalOutput((prev) => [...prev, '(No output)']);
                }
                setTerminalOutput((prev) => [...prev, '', `✓ Execution completed`, '']);
            } else if (result.message) {
                setTerminalOutput((prev) => [...prev, `✗ Error: ${result.message}`, '']);
            }
        } catch (error) {
            console.error('Execution error:', error);
            setTerminalOutput((prev) => [
                ...prev,
                `✗ Failed to connect to execution server`,
                'Make sure you have internet connection',
                '',
            ]);
        }

        setIsRunning(false);
    };

    // Send chat message
    const handleSendMessage = () => {
        if (!newMessage.trim()) return;

        const message: ChatMessage = {
            id: Date.now().toString(),
            sender: 'You',
            avatar: 'Y',
            color: '#22c55e',
            text: newMessage,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, message]);
        setNewMessage('');
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    // Clear terminal
    const clearTerminal = () => {
        setTerminalOutput(['$ Terminal cleared', '']);
    };

    return (
        <div className={styles.workspace}>
            <TopBar
                workspaceName="my-awesome-project"
                onRunCode={handleRunCode}
                isRunning={isRunning}
            />

            <div className={styles.main}>
                <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

                {/* Left Panel - File Explorer */}
                <ResizablePanel side="left" defaultWidth={260} minWidth={180} maxWidth={400}>
                    <div className={styles.explorerPanel}>
                        <div className={styles.panelHeader}>
                            <span>EXPLORER</span>
                            <div className={styles.panelActions}>
                                <button className={styles.panelBtn} title="New File">
                                    +
                                </button>
                                <button className={styles.panelBtn} title="Refresh">
                                    ↻
                                </button>
                            </div>
                        </div>
                        <div className={styles.fileTree}>
                            {fileSystem.map((node) => (
                                <FileTreeItem
                                    key={node.id}
                                    node={node}
                                    onFileClick={handleFileClick}
                                    activeFileId={activeFile?.id || null}
                                />
                            ))}
                        </div>
                    </div>
                </ResizablePanel>

                {/* Center - Editor Area */}
                <div className={styles.editorArea}>
                    {/* Editor Tabs */}
                    <div className={styles.editorTabs}>
                        {openFiles.length === 0 ? (
                            <div className={styles.noTabs}>Click a file to open it</div>
                        ) : (
                            openFiles.map((file) => (
                                <div
                                    key={file.id}
                                    className={`${styles.editorTab} ${activeFile?.id === file.id ? styles.activeTab : ''
                                        }`}
                                    onClick={() => setActiveFile(file)}
                                >
                                    <span>
                                        {file.name.endsWith('.tsx') || file.name.endsWith('.ts')
                                            ? '⚛️'
                                            : file.name.endsWith('.js')
                                                ? '🟨'
                                                : file.name.endsWith('.py')
                                                    ? '🐍'
                                                    : '📄'}
                                    </span>{' '}
                                    {file.name}
                                    <button
                                        className={styles.closeTab}
                                        onClick={(e) => handleTabClose(file.id, e)}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))
                        )}

                        {/* Language selector */}
                        {activeFile && (
                            <select
                                className={styles.langSelect}
                                value={selectedLanguage}
                                onChange={(e) => setSelectedLanguage(e.target.value)}
                            >
                                <option value="javascript">JavaScript</option>
                                <option value="python">Python</option>
                                <option value="typescript">TypeScript</option>
                                <option value="java">Java</option>
                                <option value="cpp">C++</option>
                                <option value="go">Go</option>
                                <option value="rust">Rust</option>
                                <option value="ruby">Ruby</option>
                                <option value="php">PHP</option>
                            </select>
                        )}
                    </div>

                    {/* Monaco Editor */}
                    <div className={styles.editorContent}>
                        {activeFile ? (
                            <MonacoEditor
                                height="100%"
                                language={activeFile.language || 'plaintext'}
                                value={activeFile.content || ''}
                                theme="vs-dark"
                                onChange={handleEditorChange}
                                options={{
                                    minimap: { enabled: true },
                                    fontSize: 14,
                                    fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                                    lineNumbers: 'on',
                                    roundedSelection: true,
                                    scrollBeyondLastLine: false,
                                    automaticLayout: true,
                                    tabSize: 2,
                                    wordWrap: 'on',
                                    cursorBlinking: 'smooth',
                                    smoothScrolling: true,
                                    padding: { top: 16, bottom: 16 },
                                    bracketPairColorization: { enabled: true },
                                }}
                            />
                        ) : (
                            <div className={styles.emptyEditor}>
                                <div className={styles.emptyIcon}>📂</div>
                                <h3>No file open</h3>
                                <p>Click on a file in the explorer to start editing</p>
                                <p className={styles.hint}>
                                    Try opening <strong>index.js</strong> or <strong>main.py</strong> and click Run!
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Panel - Chat */}
                <ResizablePanel side="right" defaultWidth={300} minWidth={200} maxWidth={450}>
                    <div className={styles.rightPanel}>
                        <div className={styles.panelTabs}>
                            <button className={`${styles.panelTab} ${styles.activeTab}`}>
                                Chat
                            </button>
                            <button className={styles.panelTab}>Tasks</button>
                            <button className={styles.panelTab}>Docs</button>
                        </div>
                        <div className={styles.chatPanel}>
                            <div className={styles.chatMessages}>
                                {messages.map((msg) => (
                                    <div key={msg.id} className={styles.message}>
                                        <span
                                            className={styles.msgAvatar}
                                            style={{ background: msg.color }}
                                        >
                                            {msg.avatar}
                                        </span>
                                        <div className={styles.msgContent}>
                                            <span className={styles.msgName}>{msg.sender}</span>
                                            <p>{msg.text}</p>
                                            <span className={styles.msgTime}>
                                                {msg.timestamp.toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className={styles.chatInput}>
                                <input
                                    type="text"
                                    placeholder="Type a message..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                />
                                <button className={styles.sendBtn} onClick={handleSendMessage}>
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <line x1="22" y1="2" x2="11" y2="13" />
                                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </ResizablePanel>
            </div>

            {/* Bottom Panel - Terminal */}
            <div className={styles.bottomPanel}>
                <div className={styles.terminalHeader}>
                    <div className={styles.terminalTabs}>
                        <button className={`${styles.terminalTab} ${styles.activeTab}`}>
                            Terminal
                        </button>
                        <button className={styles.terminalTab}>Output</button>
                        <button className={styles.terminalTab}>Problems</button>
                    </div>
                    <div className={styles.terminalActions}>
                        <button className={styles.terminalBtn} onClick={clearTerminal} title="Clear">
                            🗑️
                        </button>
                        <button className={styles.terminalBtn}>+</button>
                    </div>
                </div>
                <div className={styles.terminalContent}>
                    {terminalOutput.map((line, i) => (
                        <div key={i} className={styles.terminalLine}>
                            {line.startsWith('$') ? (
                                <>
                                    <span className={styles.prompt}>$</span>
                                    {line.slice(1)}
                                </>
                            ) : line.startsWith('✓') ? (
                                <span className={styles.success}>{line}</span>
                            ) : line.startsWith('✗') ? (
                                <span className={styles.error}>{line}</span>
                            ) : line.startsWith('▲') ? (
                                <span className={styles.info}>{line}</span>
                            ) : (
                                line
                            )}
                        </div>
                    ))}
                    <div className={styles.terminalLine}>
                        <span className={styles.prompt}>$</span>
                        <span className={styles.terminalCursor}>_</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
