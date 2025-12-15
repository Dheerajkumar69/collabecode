'use client';

import { useState, useEffect } from 'react';
import styles from './DocsEditor.module.css';

interface DocsEditorProps {
    onAIGenerate?: (section: string) => void;
}

const templates = [
    { id: 'readme', name: 'README', icon: '📖' },
    { id: 'api', name: 'API Docs', icon: '🔌' },
    { id: 'guide', name: 'User Guide', icon: '📚' },
    { id: 'changelog', name: 'Changelog', icon: '📝' },
];

const sections = [
    { id: 'overview', title: 'Overview' },
    { id: 'installation', title: 'Installation' },
    { id: 'usage', title: 'Usage' },
    { id: 'api', title: 'API Reference' },
    { id: 'examples', title: 'Examples' },
];

const defaultContent = `# CollabCode Documentation

## Overview

CollabCode is a unified collaborative development platform that enables teams to code together in real-time.

### Features

- **Real-time collaboration** - Multiple developers can edit the same file simultaneously
- **In-browser code execution** - Run code directly in your browser
- **Integrated communication** - Chat and voice calls built-in
- **Task management** - Kanban boards for project organization
- **AI-assisted documentation** - Generate docs with AI help

## Getting Started

\`\`\`bash
npm install collabecode
npm run dev
\`\`\`

Visit \`http://localhost:3000\` to start collaborating!
`;

const STORAGE_KEY = 'collabcode-docs';

export default function DocsEditor({ onAIGenerate }: DocsEditorProps) {
    const [activeSection, setActiveSection] = useState('overview');
    const [content, setContent] = useState(defaultContent);
    const [isSaving, setIsSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setContent(data.content);
                setLastSaved(new Date(data.lastSaved));
            } catch (e) {
                console.error('Failed to load docs:', e);
            }
        }
    }, []);

    // Auto-save on content change
    useEffect(() => {
        const timer = setTimeout(() => {
            if (content !== defaultContent || lastSaved) {
                setIsSaving(true);
                localStorage.setItem(STORAGE_KEY, JSON.stringify({
                    content,
                    lastSaved: new Date().toISOString(),
                }));
                setTimeout(() => {
                    setIsSaving(false);
                    setLastSaved(new Date());
                }, 500);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [content, lastSaved]);

    const handleAIGenerate = () => {
        if (onAIGenerate) {
            onAIGenerate(activeSection);
        } else {
            // Mock AI generation
            const aiAddition = `\n\n## ${activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}\n\n*AI-generated content would appear here. Connect to an AI API like OpenAI or Gemini for real generation.*\n`;
            setContent(prev => prev + aiAddition);
        }
    };

    const handleExport = () => {
        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'documentation.md';
        a.click();
        URL.revokeObjectURL(url);
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Simple markdown to HTML converter
    const renderMarkdown = (md: string) => {
        return md
            .replace(/^### (.*)/gm, '<h3>$1</h3>')
            .replace(/^## (.*)/gm, '<h2>$1</h2>')
            .replace(/^# (.*)/gm, '<h1>$1</h1>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
            .replace(/^- (.*)/gm, '<li>$1</li>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br/>');
    };

    return (
        <div className={styles.docsEditor}>
            {/* Left Navigation */}
            <div className={styles.nav}>
                <div className={styles.navHeader}>
                    <h3>Documentation</h3>
                </div>

                <div className={styles.templates}>
                    <span className={styles.navLabel}>Templates</span>
                    <div className={styles.templateGrid}>
                        {templates.map(template => (
                            <button key={template.id} className={styles.templateBtn}>
                                <span>{template.icon}</span>
                                <span>{template.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.sections}>
                    <span className={styles.navLabel}>Sections</span>
                    {sections.map(section => (
                        <button
                            key={section.id}
                            className={`${styles.sectionBtn} ${activeSection === section.id ? styles.active : ''}`}
                            onClick={() => setActiveSection(section.id)}
                        >
                            {section.title}
                        </button>
                    ))}
                </div>
            </div>

            {/* Editor */}
            <div className={styles.editor}>
                <div className={styles.toolbar}>
                    <div className={styles.toolbarGroup}>
                        <button className={styles.toolBtn} title="Bold">B</button>
                        <button className={styles.toolBtn} title="Italic">I</button>
                        <button className={styles.toolBtn} title="Code">{`</>`}</button>
                        <button className={styles.toolBtn} title="Link">🔗</button>
                        <button className={styles.toolBtn} title="Image">🖼️</button>
                    </div>

                    <div className={styles.toolbarRight}>
                        {isSaving && <span className={styles.saving}>Saving...</span>}
                        {!isSaving && lastSaved && (
                            <span className={styles.saved}>Saved at {formatTime(lastSaved)}</span>
                        )}
                        <button className={styles.exportBtn} onClick={handleExport}>
                            📥 Export
                        </button>
                        <button className={styles.aiBtn} onClick={handleAIGenerate}>
                            <span>✨</span>
                            Generate with AI
                        </button>
                    </div>
                </div>

                <textarea
                    className={styles.textArea}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Start writing your documentation..."
                />
            </div>

            {/* Preview */}
            <div className={styles.preview}>
                <div className={styles.previewHeader}>
                    <span>Live Preview</span>
                </div>
                <div className={styles.previewContent}>
                    <div
                        className={styles.markdown}
                        dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
                    />
                </div>
            </div>
        </div>
    );
}
