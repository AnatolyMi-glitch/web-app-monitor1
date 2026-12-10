import '@testing-library/jest-dom/vitest';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { apiClient } from '../api/client';
import App from '../App';

describe('Проверка правильности развертывания Frontend (Smoke Tests)', () => {
  
  it('1. Переменные окружения (.env) загружены и задан базовый URL API', () => {
    const baseUrl = apiClient.defaults.baseURL;
    expect(baseUrl).toBeDefined();
    expect(baseUrl).not.toBe('');
    expect(baseUrl).toMatch(/^https?:\/\//);
  });

  it('2. HTTP-клиент (Axios) настроен с корректными заголовками и таймаутом', () => {
    expect(apiClient.defaults.timeout).toBe(10000);
    expect(apiClient.defaults.headers['Content-Type']).toBe('application/json');
  });

  it('3. Главный экран приложения (App) рендерится без критических ошибок', () => {
    render(<App />);
    
    expect(screen.getByText('AppMonitor')).toBeInTheDocument();
    expect(screen.getByText('Обзор системы')).toBeInTheDocument();
  });

  it('4. Все основные пункты навигационного меню присутствуют в DOM', () => {
    render(<App />);
    
    expect(screen.getByText('Дашборд')).toBeInTheDocument();
    expect(screen.getByText('Сервисы')).toBeInTheDocument();
    expect(screen.getByText('Инциденты')).toBeInTheDocument();
  });

});
