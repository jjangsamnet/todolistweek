import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { TodoItem, Priority, Category, DayOfWeek } from '../types/todo';
import { TodoItemRow } from './TodoItemRow';

interface DayCardProps {
  dayKey: DayOfWeek | 'weekly';
  label: string;
  dateString?: string;
  isToday?: boolean;
  todos: TodoItem[];
  onAddTodo: (text: string, priority: Priority, category: Category, day: DayOfWeek | 'weekly') => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<TodoItem>) => void;
  onDropTodo: (todoId: string, targetDay: DayOfWeek | 'weekly') => void;
  onDragStartTodo: (id: string) => void;
}

export const DayCard: React.FC<DayCardProps> = ({
  dayKey,
  label,
  dateString,
  isToday = false,
  todos,
  onAddTodo,
  onToggleComplete,
  onDelete,
  onUpdate,
  onDropTodo,
  onDragStartTodo,
}) => {
  const [inputText, setInputText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('work');
  const [isDragOver, setIsDragOver] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onAddTodo(inputText.trim(), priority, category, dayKey);
    setInputText('');
    setPriority('medium'); // Reset priority
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const id = e.dataTransfer.getData('text/plain');
    if (id) {
      onDropTodo(id, dayKey);
    }
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    onDragStartTodo(id);
  };

  // Calculations
  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;
  const progressRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div
      className={`day-card ${isToday ? 'today' : ''} ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="day-header">
        <div className="day-title-row">
          <span className="day-name">{label}</span>
          {dateString && <span className="day-date">{dateString}</span>}
          {isToday && <span className="day-badge">Today</span>}
        </div>
        {totalCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.25rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {completedCount}/{totalCount} 완료
            </span>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>
              {progressRate}%
            </span>
          </div>
        )}
        {totalCount > 0 && (
          <div className="day-progress-mini">
            <div className="day-progress-fill" style={{ width: `${progressRate}%` }}></div>
          </div>
        )}
      </div>

      <div className="todos-container">
        {totalCount === 0 ? (
          <div className="todos-empty">
            <span>할 일이 없습니다.</span>
          </div>
        ) : (
          todos.map((todo) => (
            <TodoItemRow
              key={todo.id}
              todo={todo}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onUpdate={onUpdate}
              onDragStart={handleDragStart}
            />
          ))
        )}
      </div>

      <div className="add-todo-footer">
        <form onSubmit={handleSubmit} className="add-todo-form">
          <div className="add-todo-row-1">
            <input
              type="text"
              className="todo-input"
              placeholder={dayKey === 'weekly' ? '주간 공통 할 일 추가...' : '할 일 추가...'}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem', borderRadius: '0.5rem' }} title="추가">
              <Plus size={16} />
            </button>
          </div>
          <div className="add-todo-row-2">
            <select
              className="select-custom"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              title="중요도 설정"
            >
              <option value="low">중요도: 낮음</option>
              <option value="medium">중요도: 보통</option>
              <option value="high">중요도: 높음</option>
            </select>

            <select
              className="select-custom"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              title="카테고리 설정"
            >
              <option value="work">업무</option>
              <option value="personal">개인</option>
              <option value="shopping">쇼핑</option>
              <option value="health">건강</option>
              <option value="other">기타</option>
            </select>
          </div>
        </form>
      </div>
    </div>
  );
};
