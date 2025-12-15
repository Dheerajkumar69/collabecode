'use client';

import { useState, useMemo } from 'react';
import styles from './SearchPanel.module.css';

interface SearchResult {
    id: string;
    fileName: string;
    filePath: string;
    lineNumber: number;
    lineContent: string;
    matchStart: number;
    matchEnd: number;
}

// Mock file contents for search
const fileContents: Record<string, string[]> = {
    'src/app/page.tsx': [
        "import Header from '../components/Header';",
        "import Footer from '../components/Footer';",
        "",
        "export default function Page() {",
        "  return (",
        "    <div className='container'>",
        "      <Header title='Welcome to CollabCode' />",
        "      <main>",
        "        <h2>Start Building Amazing Things</h2>",
        "      </main>",
        "    </div>",
        "  );",
        "}",
    ],
    'src/components/Header.tsx': [
        "import React from 'react';",
        "",
        "interface HeaderProps {",
        "  title: string;",
        "}",
        "",
        "export default function Header({ title }: HeaderProps) {",
        "  return (",
        "    <header className='header'>",
        "      <h1>{title}</h1>",
        "      <nav>",
        "        <a href='/'>Home</a>",
        "        <a href='/about'>About</a>",
        "      </nav>",
        "    </header>",
        "  );",
        "}",
    ],
    'index.js': [
        "console.log('Hello from CollabCode!');",
        "console.log('Welcome to real-time collaboration.');",
        "",
        "const add = (a, b) => a + b;",
        "console.log('2 + 3 =', add(2, 3));",
        "",
        "for (let i = 1; i <= 5; i++) {",
        "  console.log(`Count: ${i}`);",
        "}",
    ],
    'main.py': [
        "# Python example",
        "print('Hello from Python!')",
        "",
        "def fibonacci(n):",
        "    if n <= 1:",
        "        return n",
        "    return fibonacci(n-1) + fibonacci(n-2)",
        "",
        "for i in range(10):",
        "    print(f'fib({i}) = {fibonacci(i)}')",
    ],
    'package.json': [
        '{',
        '  "name": "my-project",',
        '  "version": "1.0.0",',
        '  "scripts": {',
        '    "dev": "next dev"',
        '  }',
        '}',
    ],
};

interface SearchPanelProps {
    onResultClick?: (filePath: string, lineNumber: number) => void;
}

export default function SearchPanel({ onResultClick }: SearchPanelProps) {
    const [query, setQuery] = useState('');
    const [caseSensitive, setCaseSensitive] = useState(false);
    const [wholeWord, setWholeWord] = useState(false);

    const results = useMemo(() => {
        if (!query.trim() || query.length < 2) return [];

        const searchResults: SearchResult[] = [];
        const searchQuery = caseSensitive ? query : query.toLowerCase();

        Object.entries(fileContents).forEach(([filePath, lines]) => {
            lines.forEach((line, index) => {
                const searchLine = caseSensitive ? line : line.toLowerCase();
                let matchIndex = searchLine.indexOf(searchQuery);

                while (matchIndex !== -1) {
                    if (wholeWord) {
                        const before = matchIndex === 0 ? ' ' : searchLine[matchIndex - 1];
                        const after = matchIndex + searchQuery.length >= searchLine.length
                            ? ' '
                            : searchLine[matchIndex + searchQuery.length];

                        if (/\w/.test(before) || /\w/.test(after)) {
                            matchIndex = searchLine.indexOf(searchQuery, matchIndex + 1);
                            continue;
                        }
                    }

                    searchResults.push({
                        id: `${filePath}-${index}-${matchIndex}`,
                        fileName: filePath.split('/').pop() || filePath,
                        filePath,
                        lineNumber: index + 1,
                        lineContent: line,
                        matchStart: matchIndex,
                        matchEnd: matchIndex + query.length,
                    });

                    matchIndex = searchLine.indexOf(searchQuery, matchIndex + 1);
                }
            });
        });

        return searchResults.slice(0, 50);
    }, [query, caseSensitive, wholeWord]);

    const highlightMatch = (text: string, start: number, end: number) => {
        return (
            <>
                {text.substring(0, start)}
                <mark className={styles.highlight}>{text.substring(start, end)}</mark>
                {text.substring(end)}
            </>
        );
    };

    return (
        <div className={styles.searchPanel}>
            <div className={styles.header}>
                <h3>Search</h3>
            </div>

            <div className={styles.searchBox}>
                <input
                    type="text"
                    placeholder="Search in files..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className={styles.searchInput}
                />
                <div className={styles.options}>
                    <label className={styles.option}>
                        <input
                            type="checkbox"
                            checked={caseSensitive}
                            onChange={(e) => setCaseSensitive(e.target.checked)}
                        />
                        <span title="Case sensitive">Aa</span>
                    </label>
                    <label className={styles.option}>
                        <input
                            type="checkbox"
                            checked={wholeWord}
                            onChange={(e) => setWholeWord(e.target.checked)}
                        />
                        <span title="Whole word">[ab]</span>
                    </label>
                </div>
            </div>

            {query.length >= 2 && (
                <div className={styles.resultCount}>
                    {results.length} result{results.length !== 1 ? 's' : ''} in {
                        new Set(results.map(r => r.filePath)).size
                    } file{new Set(results.map(r => r.filePath)).size !== 1 ? 's' : ''}
                </div>
            )}

            <div className={styles.results}>
                {results.map((result) => (
                    <div
                        key={result.id}
                        className={styles.result}
                        onClick={() => onResultClick?.(result.filePath, result.lineNumber)}
                    >
                        <div className={styles.resultFile}>
                            <span className={styles.fileIcon}>📄</span>
                            <span className={styles.fileName}>{result.fileName}</span>
                            <span className={styles.lineNum}>:{result.lineNumber}</span>
                        </div>
                        <div className={styles.resultLine}>
                            {highlightMatch(result.lineContent, result.matchStart, result.matchEnd)}
                        </div>
                    </div>
                ))}

                {query.length >= 2 && results.length === 0 && (
                    <div className={styles.noResults}>
                        <span>🔍</span>
                        <p>No results found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
