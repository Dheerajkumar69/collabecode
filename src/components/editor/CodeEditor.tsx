'use client';

import { useRef, useEffect } from 'react';
import Editor, { OnMount, OnChange } from '@monaco-editor/react';
import styles from './CodeEditor.module.css';

interface CodeEditorProps {
    value?: string;
    language?: string;
    theme?: 'vs-dark' | 'light';
    onChange?: (value: string | undefined) => void;
    readOnly?: boolean;
}

export default function CodeEditor({
    value = '',
    language = 'typescript',
    theme = 'vs-dark',
    onChange,
    readOnly = false,
}: CodeEditorProps) {
    const editorRef = useRef<unknown>(null);

    const handleEditorDidMount: OnMount = (editor) => {
        editorRef.current = editor;
        // Focus the editor
        editor.focus();
    };

    const handleChange: OnChange = (value) => {
        if (onChange) {
            onChange(value);
        }
    };

    return (
        <div className={styles.editorContainer}>
            <Editor
                height="100%"
                defaultLanguage={language}
                language={language}
                value={value}
                theme={theme}
                onChange={handleChange}
                onMount={handleEditorDidMount}
                options={{
                    minimap: { enabled: true },
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                    lineNumbers: 'on',
                    roundedSelection: true,
                    scrollBeyondLastLine: false,
                    readOnly,
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: 'on',
                    formatOnPaste: true,
                    formatOnType: true,
                    cursorBlinking: 'smooth',
                    cursorSmoothCaretAnimation: 'on',
                    smoothScrolling: true,
                    padding: { top: 16, bottom: 16 },
                    renderLineHighlight: 'all',
                    bracketPairColorization: { enabled: true },
                    guides: {
                        bracketPairs: true,
                        indentation: true,
                    },
                }}
                loading={
                    <div className={styles.loading}>
                        <div className={styles.spinner} />
                        Loading editor...
                    </div>
                }
            />
        </div>
    );
}
