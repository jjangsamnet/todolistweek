import React from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  currentDate: Date;
  onPrevWeek: () => void;
  onNextWeek: () => void;
  onToday: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentDate,
  onPrevWeek,
  onNextWeek,
  onToday,
  theme,
  toggleTheme,
}) => {
  // Calculate start and end date of the week (Monday to Sunday)
  const getWeekRangeString = (date: Date): string => {
    const tempDate = new Date(date);
    const day = tempDate.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day; // Adjust if Sunday
    
    const monday = new Date(tempDate);
    monday.setDate(tempDate.getDate() + diffToMonday);
    
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    
    const formatDate = (d: Date): string => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const dateVal = String(d.getDate()).padStart(2, '0');
      return `${year}.${month}.${dateVal}`;
    };

    return `${formatDate(monday)} - ${formatDate(sunday)}`;
  };

  return (
    <header className="header-glass">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div 
          style={{ 
            backgroundColor: 'var(--primary-light)', 
            color: 'var(--primary)', 
            padding: '0.6rem', 
            borderRadius: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <CalendarDays size={24} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>주간 투두리스트</h1>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Weekly Task Planner</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div className="nav-buttons">
          <button className="btn btn-secondary btn-icon-only" onClick={onPrevWeek} title="이전 주">
            <ChevronLeft size={18} />
          </button>
          
          <button className="btn btn-secondary" onClick={onToday} style={{ minWidth: '70px' }}>
            오늘
          </button>
          
          <button className="btn btn-secondary btn-icon-only" onClick={onNextWeek} title="다음 주">
            <ChevronRight size={18} />
          </button>
        </div>

        <div 
          style={{ 
            fontSize: '1rem', 
            fontWeight: 600, 
            color: 'var(--text-primary)',
            background: 'var(--card-header-bg)',
            padding: '0.6rem 1.2rem',
            borderRadius: '0.75rem',
            border: '1px solid var(--glass-border)',
            minWidth: '220px',
            textAlign: 'center'
          }}
        >
          {getWeekRangeString(currentDate)}
        </div>

        <button 
          className="btn-theme-toggle" 
          onClick={toggleTheme} 
          title={theme === 'light' ? '다크 모드 켜기' : '라이트 모드 켜기'}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};
