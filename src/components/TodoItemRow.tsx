import React, { useState } from 'react';
import { Trash2, Edit2, Check, X, GripVertical } from 'lucide-react';
import type { TodoItem, Priority, Category } from '../types/todo';

interface TodoItemRowProps {
  todo: TodoItem;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<TodoItem>) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
}

export const TodoItemRow: React.FC<TodoItemRowProps> = ({
  todo,
  onToggleComplete,
  onDelete,
  onUpdate,
  onDragStart,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);
  const [editCategory, setEditCategory] = useState<Category>(todo.category);
  const [isDragging, setIsDragging] = useState(false);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editText.trim()) return;
    onUpdate(todo.id, {
      text: editText,
      priority: editPriority,
      category: editCategory,
    });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setIsEditing(false);
  };

  const priorityLabel = {
    high: '높음',
    medium: '보통',
    low: '낮음',
  };

  const categoryLabel = {
    work: '업무',
    personal: '개인',
    shopping: '쇼핑',
    health: '건강',
    other: '기타',
  };

  const handleDragStartInternal = (e: React.DragEvent) => {
    setIsDragging(true);
    onDragStart(e, todo.id);
  };

  const handleDragEndInternal = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={`todo-row ${todo.completed ? 'completed' : ''} ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={handleDragStartInternal}
      onDragEnd={handleDragEndInternal}
    >
      {isEditing ? (
        <form onSubmit={handleEditSubmit} className="todo-edit-form" onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            className="todo-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
          <div className="add-todo-row-2">
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              <select
                className="select-custom"
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value as Priority)}
              >
                <option value="low">중요도: 낮음</option>
                <option value="medium">중요도: 보통</option>
                <option value="high">중요도: 높음</option>
              </select>

              <select
                className="select-custom"
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value as Category)}
              >
                <option value="work">업무</option>
                <option value="personal">개인</option>
                <option value="shopping">쇼핑</option>
                <option value="health">건강</option>
                <option value="other">기타</option>
              </select>
            </div>

            <div className="todo-edit-actions">
              <button type="submit" className="btn btn-primary" style={{ padding: '0.35rem 0.6rem' }} title="저장">
                <Check size={14} />
              </button>
              <button type="button" className="btn btn-secondary" style={{ padding: '0.35rem 0.6rem' }} onClick={handleCancelEdit} title="취소">
                <X size={14} />
              </button>
            </div>
          </div>
        </form>
      ) : (
        <>
          <div className="todo-main-content">
            <div 
              style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', cursor: 'grab', marginRight: '2px' }}
              title="끌어서 다른 요일로 이동"
            >
              <GripVertical size={14} />
            </div>

            <div className="todo-checkbox-wrapper">
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => onToggleComplete(todo.id)}
                title="완료 체크"
              />
            </div>
            
            <span 
              className="todo-text" 
              onDoubleClick={() => setIsEditing(true)}
              title="더블클릭하여 수정"
            >
              {todo.text}
            </span>
          </div>

          <div className="todo-meta">
            <div className="todo-tags-group">
              <span className={`badge-priority priority-${todo.priority}`}>
                {priorityLabel[todo.priority]}
              </span>
              <span className={`badge-tag tag-${todo.category}`}>
                {categoryLabel[todo.category]}
              </span>
            </div>

            <div className="todo-actions" onClick={(e) => e.stopPropagation()}>
              <button
                className="btn btn-secondary btn-icon-only"
                style={{ padding: '0.25rem', border: 'none', background: 'transparent' }}
                onClick={() => setIsEditing(true)}
                title="수정"
              >
                <Edit2 size={12} style={{ color: 'var(--text-secondary)' }} />
              </button>
              <button
                className="btn btn-secondary btn-icon-only"
                style={{ padding: '0.25rem', border: 'none', background: 'transparent' }}
                onClick={() => onDelete(todo.id)}
                title="삭제"
              >
                <Trash2 size={12} style={{ color: '#ef4444' }} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
