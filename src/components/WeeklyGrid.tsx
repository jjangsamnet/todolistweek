import React from 'react';
import type { TodoItem, Priority, Category, DayOfWeek } from '../types/todo';
import { DayCard } from './DayCard';

interface WeeklyGridProps {
  currentDate: Date;
  todos: TodoItem[];
  onAddTodo: (text: string, priority: Priority, category: Category, day: DayOfWeek | 'weekly') => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<TodoItem>) => void;
  onDropTodo: (todoId: string, targetDay: DayOfWeek | 'weekly') => void;
  onDragStartTodo: (id: string) => void;
}

export const WeeklyGrid: React.FC<WeeklyGridProps> = ({
  currentDate,
  todos,
  onAddTodo,
  onToggleComplete,
  onDelete,
  onUpdate,
  onDropTodo,
  onDragStartTodo,
}) => {
  // Get Monday of the current date's week
  const getMonday = (date: Date): Date => {
    const tempDate = new Date(date);
    const day = tempDate.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(tempDate);
    monday.setDate(tempDate.getDate() + diffToMonday);
    monday.setHours(0, 0, 0, 0);
    return monday;
  };

  const monday = getMonday(currentDate);

  const dayNames = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];
  const dayKeys: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  const daysData = dayKeys.map((key, index) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + index);
    
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const dateVal = String(d.getDate()).padStart(2, '0');
    
    // Check if it's today
    const today = new Date();
    const isToday = 
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear();

    return {
      key,
      label: dayNames[index],
      dateString: `${month}.${dateVal}`,
      isToday,
      todos: todos.filter((todo) => todo.day === key),
    };
  });

  const weeklyBacklogTodos = todos.filter((todo) => todo.day === 'weekly');

  return (
    <main className="weekly-grid">
      {/* 7 Days of the Week */}
      {daysData.map((day) => (
        <DayCard
          key={day.key}
          dayKey={day.key}
          label={day.label}
          dateString={day.dateString}
          isToday={day.isToday}
          todos={day.todos}
          onAddTodo={onAddTodo}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onDropTodo={onDropTodo}
          onDragStartTodo={onDragStartTodo}
        />
      ))}

      {/* Weekly Backlog / Inbox Card */}
      <DayCard
        dayKey="weekly"
        label="주간 공통 할 일"
        todos={weeklyBacklogTodos}
        onAddTodo={onAddTodo}
        onToggleComplete={onToggleComplete}
        onDelete={onDelete}
        onUpdate={onUpdate}
        onDropTodo={onDropTodo}
        onDragStartTodo={onDragStartTodo}
      />
    </main>
  );
};
