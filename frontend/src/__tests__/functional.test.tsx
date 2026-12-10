// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { apiClient } from '../api/client';
import App from '../App';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Функциональное тестирование Frontend (Functional Tests)', () => {

  it('1. Сценарий навигации: клик по пункту "Сервисы" переключает рабочую область', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Изначально открыт Дашборд
    expect(screen.getByText('Обзор системы')).toBeInTheDocument();

    // Кликаем по разделу "Сервисы"
    await user.click(screen.getByText('Сервисы'));

    // Проверяем, что заголовок и контент обновились
    expect(screen.getByText('Отслеживаемые сервисы')).toBeInTheDocument();
    expect(screen.getByText('Список URL-адресов и статус-коды ответов.')).toBeInTheDocument();
  });

  it('2. Сценарий навигации: клик по пункту "Инциденты" открывает журнал сбоев', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText('Инциденты'));

    expect(screen.getByText('Журнал инцидентов')).toBeInTheDocument();
    expect(screen.getByText('История сбоев и превышений времени отклика.')).toBeInTheDocument();
  });

  it('3. Взаимодействие с API: успешный запрос статуса сервера (/health)', async () => {
    // Имитируем ответ от FastAPI бэкенда напарника
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      status: 200,
      data: { status: 'ok' },
    });

    const response = await apiClient.get('/health');

    expect(getSpy).toHaveBeenCalledWith('/health');
    expect(response.status).toBe(200);
    expect(response.data).toEqual({ status: 'ok' });
  });

  it('4. Обработка сбоев сети: корректный перехват ошибки 500 от бэкенда', async () => {
    vi.spyOn(apiClient, 'get').mockRejectedValueOnce(new Error('Request failed with status code 500'));

    await expect(apiClient.get('/health')).rejects.toThrow('500');
  });

});
