'use client';

import { useState, useEffect } from 'react';
import styles from './KanbanBoard.module.css';

interface Task {
    id: string;
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    assignee?: string;
    dueDate?: string;
}

interface Column {
    id: string;
    title: string;
    tasks: Task[];
}

const defaultColumns: Column[] = [
    {
        id: 'todo',
        title: 'To Do',
        tasks: [
            { id: '1', title: 'Set up authentication', priority: 'high', assignee: 'Alice' },
            { id: '2', title: 'Design landing page', priority: 'medium', assignee: 'Bob' },
            { id: '3', title: 'Create API endpoints', priority: 'high' },
        ],
    },
    {
        id: 'in-progress',
        title: 'In Progress',
        tasks: [
            { id: '4', title: 'Implement code editor', priority: 'high', assignee: 'Carol' },
            { id: '5', title: 'Build terminal component', priority: 'medium', assignee: 'Alice' },
        ],
    },
    {
        id: 'review',
        title: 'Review',
        tasks: [
            { id: '6', title: 'Fix navigation bug', priority: 'low', assignee: 'Bob' },
        ],
    },
    {
        id: 'done',
        title: 'Done',
        tasks: [
            { id: '7', title: 'Project setup', priority: 'low', assignee: 'Carol' },
            { id: '8', title: 'Install dependencies', priority: 'low', assignee: 'Alice' },
        ],
    },
];

const priorityColors = {
    low: '#22c55e',
    medium: '#f59e0b',
    high: '#ef4444',
};

const STORAGE_KEY = 'collabcode-kanban';

export default function KanbanBoard() {
    const [columns, setColumns] = useState<Column[]>(defaultColumns);
    const [draggedTask, setDraggedTask] = useState<Task | null>(null);
    const [draggedFromColumn, setDraggedFromColumn] = useState<string | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
    const [newTaskAssignee, setNewTaskAssignee] = useState('');
    const [addToColumn, setAddToColumn] = useState('todo');

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setColumns(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load kanban data:', e);
            }
        }
    }, []);

    // Save to localStorage whenever columns change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
    }, [columns]);

    const handleDragStart = (task: Task, columnId: string) => {
        setDraggedTask(task);
        setDraggedFromColumn(columnId);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (targetColumnId: string) => {
        if (!draggedTask || !draggedFromColumn) return;

        setColumns(prevColumns => {
            return prevColumns.map(column => {
                if (column.id === draggedFromColumn) {
                    return {
                        ...column,
                        tasks: column.tasks.filter(t => t.id !== draggedTask.id),
                    };
                }
                if (column.id === targetColumnId) {
                    return {
                        ...column,
                        tasks: [...column.tasks, draggedTask],
                    };
                }
                return column;
            });
        });

        setDraggedTask(null);
        setDraggedFromColumn(null);
    };

    const handleAddTask = () => {
        if (!newTaskTitle.trim()) return;

        const newTask: Task = {
            id: Date.now().toString(),
            title: newTaskTitle,
            priority: newTaskPriority,
            assignee: newTaskAssignee || undefined,
        };

        setColumns(prevColumns => {
            return prevColumns.map(column => {
                if (column.id === addToColumn) {
                    return {
                        ...column,
                        tasks: [...column.tasks, newTask],
                    };
                }
                return column;
            });
        });

        setNewTaskTitle('');
        setNewTaskPriority('medium');
        setNewTaskAssignee('');
        setShowAddModal(false);
    };

    const handleDeleteTask = (taskId: string, columnId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setColumns(prevColumns => {
            return prevColumns.map(column => {
                if (column.id === columnId) {
                    return {
                        ...column,
                        tasks: column.tasks.filter(t => t.id !== taskId),
                    };
                }
                return column;
            });
        });
    };

    return (
        <div className={styles.board}>
            <div className={styles.header}>
                <h2 className={styles.title}>Project Tasks</h2>
                <button className={styles.addBtn} onClick={() => setShowAddModal(true)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Add Task
                </button>
            </div>

            <div className={styles.columns}>
                {columns.map(column => (
                    <div
                        key={column.id}
                        className={styles.column}
                        onDragOver={handleDragOver}
                        onDrop={() => handleDrop(column.id)}
                    >
                        <div className={styles.columnHeader}>
                            <span className={styles.columnTitle}>{column.title}</span>
                            <span className={styles.taskCount}>{column.tasks.length}</span>
                        </div>

                        <div className={styles.taskList}>
                            {column.tasks.map(task => (
                                <div
                                    key={task.id}
                                    className={styles.taskCard}
                                    draggable
                                    onDragStart={() => handleDragStart(task, column.id)}
                                >
                                    <div className={styles.taskHeader}>
                                        <span
                                            className={styles.priority}
                                            style={{ background: priorityColors[task.priority] }}
                                        />
                                        <span className={styles.taskTitle}>{task.title}</span>
                                        <button
                                            className={styles.deleteBtn}
                                            onClick={(e) => handleDeleteTask(task.id, column.id, e)}
                                            title="Delete task"
                                        >
                                            ×
                                        </button>
                                    </div>
                                    {task.assignee && (
                                        <div className={styles.taskFooter}>
                                            <span className={styles.assignee}>
                                                <span className={styles.assigneeAvatar}>
                                                    {task.assignee[0]}
                                                </span>
                                                {task.assignee}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Task Modal */}
            {showAddModal && (
                <div className={styles.modalOverlay} onClick={() => setShowAddModal(false)}>
                    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <h3>Add New Task</h3>
                            <button className={styles.closeBtn} onClick={() => setShowAddModal(false)}>×</button>
                        </div>
                        <div className={styles.modalBody}>
                            <div className={styles.formGroup}>
                                <label>Title</label>
                                <input
                                    type="text"
                                    value={newTaskTitle}
                                    onChange={(e) => setNewTaskTitle(e.target.value)}
                                    placeholder="Enter task title..."
                                    autoFocus
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Priority</label>
                                <select
                                    value={newTaskPriority}
                                    onChange={(e) => setNewTaskPriority(e.target.value as 'low' | 'medium' | 'high')}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                            <div className={styles.formGroup}>
                                <label>Assignee</label>
                                <input
                                    type="text"
                                    value={newTaskAssignee}
                                    onChange={(e) => setNewTaskAssignee(e.target.value)}
                                    placeholder="Enter assignee name..."
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Column</label>
                                <select
                                    value={addToColumn}
                                    onChange={(e) => setAddToColumn(e.target.value)}
                                >
                                    <option value="todo">To Do</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="review">Review</option>
                                    <option value="done">Done</option>
                                </select>
                            </div>
                            <button className={styles.submitBtn} onClick={handleAddTask}>
                                Add Task
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
