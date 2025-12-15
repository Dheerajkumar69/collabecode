'use client';

import { useState, useRef, useCallback, ReactNode } from 'react';
import styles from './ResizablePanel.module.css';

interface ResizablePanelProps {
    children: ReactNode;
    defaultWidth?: number;
    minWidth?: number;
    maxWidth?: number;
    side: 'left' | 'right';
    className?: string;
}

export default function ResizablePanel({
    children,
    defaultWidth = 280,
    minWidth = 200,
    maxWidth = 500,
    side,
    className = '',
}: ResizablePanelProps) {
    const [width, setWidth] = useState(defaultWidth);
    const [isResizing, setIsResizing] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);

    const startResizing = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        setIsResizing(true);
    }, []);

    const stopResizing = useCallback(() => {
        setIsResizing(false);
    }, []);

    const resize = useCallback(
        (e: MouseEvent) => {
            if (!isResizing || !panelRef.current) return;

            const panelRect = panelRef.current.getBoundingClientRect();
            let newWidth: number;

            if (side === 'left') {
                newWidth = e.clientX - panelRect.left;
            } else {
                newWidth = panelRect.right - e.clientX;
            }

            newWidth = Math.max(minWidth, Math.min(maxWidth, newWidth));
            setWidth(newWidth);
        },
        [isResizing, minWidth, maxWidth, side]
    );

    // Add event listeners when resizing
    if (typeof window !== 'undefined') {
        if (isResizing) {
            window.addEventListener('mousemove', resize);
            window.addEventListener('mouseup', stopResizing);
        } else {
            window.removeEventListener('mousemove', resize);
            window.removeEventListener('mouseup', stopResizing);
        }
    }

    return (
        <div
            ref={panelRef}
            className={`${styles.panel} ${className}`}
            style={{ width: `${width}px` }}
        >
            {children}
            <div
                className={`${styles.resizer} ${side === 'left' ? styles.resizerRight : styles.resizerLeft} ${isResizing ? styles.resizing : ''}`}
                onMouseDown={startResizing}
            />
        </div>
    );
}
