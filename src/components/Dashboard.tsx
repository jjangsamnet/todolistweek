import React from 'react';
import { Award, CheckCircle, ListTodo, RotateCcw } from 'lucide-react';
import type { TodoItem } from '../types/todo';

interface DashboardProps {
  todos: TodoItem[];
  onClearWeek: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ todos, onClearWeek }) => {
  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const getMotivationalMessage = (rate: number, total: number): string => {
    if (total === 0) return '이번 주 새로운 할 일들을 등록해보세요! 🚀';
    if (rate === 0) return '첫 할 일을 완료하러 출발해볼까요? 💪';
    if (rate < 30) return '좋은 시작입니다! 하나씩 차근차근 해결해봐요. ✨';
    if (rate < 70) return '벌써 절반 가까이 해내셨네요! 대단해요. 🔥';
    if (rate < 100) return '목표 완료가 코앞이에요! 조금만 더 힘내세요! 🌟';
    return '완벽해요! 이번 주 할 일을 모두 완료하셨습니다! 대성공! 🎉';
  };

  const handleClearConfirm = () => {
    if (window.confirm('이번 주의 모든 할 일을 삭제하시겠습니까? (복구할 수 없습니다.)')) {
      onClearWeek();
    }
  };

  return (
    <div className="dashboard-grid">
      <div className="dashboard-card">
        <div className="progress-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={20} style={{ color: 'var(--primary)' }} />
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>주간 진행도</h3>
          </div>
          <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.1rem' }}>
            {completionRate}%
          </span>
        </div>
        
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${completionRate}%` }}></div>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
          {getMotivationalMessage(completionRate, totalCount)}
        </p>
      </div>

      <div className="dashboard-card" style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>
        <div className="stat-group">
          <div className="stat-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)' }}>
              <ListTodo size={16} />
              <span className="stat-label">등록된 일과</span>
            </div>
            <span className="stat-value">{totalCount}개</span>
          </div>

          <div style={{ width: '1px', height: '40px', background: 'var(--border-light)' }}></div>

          <div className="stat-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)' }}>
              <CheckCircle size={16} />
              <span className="stat-label">완료한 일과</span>
            </div>
            <span className="stat-value" style={{ color: '#059669' }}>{completedCount}개</span>
          </div>
        </div>

        {totalCount > 0 && (
          <button 
            className="btn btn-danger-outline btn-icon-only" 
            onClick={handleClearConfirm}
            title="이번 주 초기화"
            style={{ borderRadius: '50%', width: '38px', height: '38px', padding: 0 }}
          >
            <RotateCcw size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
