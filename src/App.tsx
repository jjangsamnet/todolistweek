import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { WeeklyGrid } from './components/WeeklyGrid';
import { Confetti } from './components/Confetti';
import type { TodoItem, Priority, Category, DayOfWeek } from './types/todo';

// Helper to get ISO Week Key (YYYY-Www)
const getWeekKey = (date: Date): string => {
  const tempDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = tempDate.getUTCDay() || 7;
  tempDate.setUTCDate(tempDate.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(tempDate.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((tempDate.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${tempDate.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
};

function App() {
  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    // System preference fallback
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  });

  // Current Week Reference Date State
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());

  // Todos State
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    const saved = localStorage.getItem('weekly-todos');
    return saved ? JSON.parse(saved) : [];
  });

  // Confetti Animation Trigger State
  const [confettiActive, setConfettiActive] = useState(false);

  // Sync theme with HTML attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync todos with localStorage
  useEffect(() => {
    localStorage.setItem('weekly-todos', JSON.stringify(todos));
  }, [todos]);

  const currentWeekKey = getWeekKey(currentDate);
  const currentWeekTodos = todos.filter((todo) => todo.weekKey === currentWeekKey);

  // Date Navigation Handlers
  const handlePrevWeek = () => {
    setCurrentDate((prev) => {
      const next = new Date(prev);
      next.setDate(prev.getDate() - 7);
      return next;
    });
  };

  const handleNextWeek = () => {
    setCurrentDate((prev) => {
      const next = new Date(prev);
      next.setDate(prev.getDate() + 7);
      return next;
    });
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Todo Operations
  const handleAddTodo = (
    text: string,
    priority: Priority,
    category: Category,
    day: DayOfWeek | 'weekly'
  ) => {
    const newTodo: TodoItem = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority,
      category,
      day,
      weekKey: currentWeekKey,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const handleToggleComplete = (id: string) => {
    const todoToToggle = todos.find((t) => t.id === id);
    if (!todoToToggle) return;

    const newCompleted = !todoToToggle.completed;
    const targetDay = todoToToggle.day;

    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: newCompleted };
      }
      return todo;
    });

    setTodos(updatedTodos);

    // Trigger confetti if a day's todos are all completed
    if (newCompleted) {
      const dayTodos = updatedTodos.filter(
        (t) => t.weekKey === currentWeekKey && t.day === targetDay
      );
      const allCompleted = dayTodos.length > 0 && dayTodos.every((t) => t.completed);
      if (allCompleted) {
        setConfettiActive(false); // Reset first if rapidly clicking
        setTimeout(() => setConfettiActive(true), 50);
      }
    }
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleUpdateTodo = (id: string, updates: Partial<TodoItem>) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
    );
  };

  const handleDropTodo = (todoId: string, targetDay: DayOfWeek | 'weekly') => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === todoId) {
          if (todo.day !== targetDay) {
            // If dragging item to complete day and it completes the target day
            const updated = { ...todo, day: targetDay };
            
            // Check if dropped into a day where all others are completed
            setTimeout(() => {
              setTodos(current => {
                const dayTodos = current.filter(t => t.weekKey === currentWeekKey && t.day === targetDay);
                const allCompleted = dayTodos.length > 0 && dayTodos.every(t => t.completed);
                // Also check if the moved item itself is completed
                if (allCompleted) {
                  setConfettiActive(true);
                }
                return current;
              });
            }, 100);

            return updated;
          }
        }
        return todo;
      })
    );
  };

  const handleDragStartTodo = (_id: string) => {
    // Can be used for tracking active drag states if needed
  };

  const handleClearWeek = () => {
    setTodos((prev) => prev.filter((todo) => todo.weekKey !== currentWeekKey));
  };

  return (
    <>
      <Confetti active={confettiActive} duration={3500} />
      <div className="container">
        <Header
          currentDate={currentDate}
          onPrevWeek={handlePrevWeek}
          onNextWeek={handleNextWeek}
          onToday={handleToday}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        
        <Dashboard 
          todos={currentWeekTodos} 
          onClearWeek={handleClearWeek} 
        />
        
        <WeeklyGrid
          currentDate={currentDate}
          todos={currentWeekTodos}
          onAddTodo={handleAddTodo}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDeleteTodo}
          onUpdate={handleUpdateTodo}
          onDropTodo={handleDropTodo}
          onDragStartTodo={handleDragStartTodo}
        />
      </div>
      <footer>
        <p>
          © {new Date().getFullYear()} 주간 투두리스트. Built with React & CSS Glassmorphism.
        </p>
      </footer>
    </>
  );
}

export default App;
