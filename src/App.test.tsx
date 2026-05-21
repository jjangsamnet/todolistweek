import { describe, it, expect, beforeAll, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom';

// Polyfill crypto.randomUUID and window.matchMedia for JSDOM
beforeAll(() => {
  if (!globalThis.crypto) {
    // @ts-expect-error polyfill
    globalThis.crypto = {};
  }
  if (!globalThis.crypto.randomUUID) {
    globalThis.crypto.randomUUID = () => {
      return (Math.random().toString(36).substring(2, 15) + 
             Math.random().toString(36).substring(2, 15)) as any;
    };
  }

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

describe('주간 투두리스트 통합 테스트 (Weekly To-Do List Integration Test)', () => {
  it('할 일의 등록, 완료 처리, 수정, 삭제가 정상적으로 동작한다.', () => {
    // 1. App 렌더링
    render(<App />);

    // 2. 투두 추가 검증
    // 요일 카드 중 첫 번째인 월요일 카드의 입력을 선택
    const inputs = screen.getAllByPlaceholderText('할 일 추가...');
    const mondayInput = inputs[0]; // 월요일 입력창

    fireEvent.change(mondayInput, { target: { value: '테스트용 할 일 입력' } });
    
    // 부모 form을 찾아 제출
    const form = mondayInput.closest('form');
    expect(form).not.toBeNull();
    if (form) {
      fireEvent.submit(form);
    }

    // 투두가 화면에 출력되는지 확인
    const todoElement = screen.getByText('테스트용 할 일 입력');
    expect(todoElement).toBeInTheDocument();

    // 3. 완료 처리 (체크박스 클릭) 검증
    const todoRow = todoElement.closest('.todo-row');
    expect(todoRow).not.toBeNull();
    
    const checkbox = todoRow?.querySelector('.todo-checkbox');
    expect(checkbox).not.toBeNull();
    if (checkbox) {
      fireEvent.click(checkbox);
    }

    // 완료된 경우 completed 클래스가 추가되었는지 확인
    expect(todoRow).toHaveClass('completed');

    // 다시 클릭하여 완료 해제
    if (checkbox) {
      fireEvent.click(checkbox);
    }
    expect(todoRow).not.toHaveClass('completed');

    // 4. 수정 기능 검증
    // 텍스트를 더블클릭하여 에디트 모드로 변경
    fireEvent.doubleClick(todoElement);

    // 에디트 입력창 값 변경
    const editInput = screen.getByDisplayValue('테스트용 할 일 입력');
    expect(editInput).toBeInTheDocument();
    fireEvent.change(editInput, { target: { value: '수정된 할 일 내용' } });

    // 수정 완료 제출
    const editForm = editInput.closest('form');
    expect(editForm).not.toBeNull();
    if (editForm) {
      fireEvent.submit(editForm);
    }

    // 수정된 텍스트가 렌더링되는지 확인
    expect(screen.getByText('수정된 할 일 내용')).toBeInTheDocument();
    expect(screen.queryByText('테스트용 할 일 입력')).not.toBeInTheDocument();

    // 5. 삭제 기능 검증
    const deleteButton = screen.getByTitle('삭제');
    expect(deleteButton).toBeInTheDocument();
    fireEvent.click(deleteButton);

    // 해당 투두가 삭제되어 화면에서 사라졌는지 확인
    expect(screen.queryByText('수정된 할 일 내용')).not.toBeInTheDocument();
  });
});
