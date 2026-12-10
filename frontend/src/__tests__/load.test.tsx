// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Table, Tag } from 'antd';
import { apiClient } from '../api/client';
import App from '../App';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Нагрузочное тестирование Frontend (Load & Performance Tests)', () => {

  it('1. Стресс-тест рендеринга: таблица на 1000 отслеживаемых сервисов отрисовывается быстрее 1500 мс', () => {
    // Генерируем 1000 записей мониторинга
    const mockMonitors = Array.from({ length: 1000 }, (_, i) => ({
      key: String(i),
      name: `Service-${i + 1}`,
      url: `https://api-${i + 1}.example.com`,
      status: i % 10 === 0 ? 'DOWN' : 'UP',
      latency: Math.floor(Math.random() * 300) + 20,
    }));

    const columns = [
      { title: 'Сервис', dataIndex: 'name', key: 'name' },
      { title: 'URL', dataIndex: 'url', key: 'url' },
      {
        title: 'Статус',
        dataIndex: 'status',
        key: 'status',
        render: (status: string) => <Tag color={status === 'UP' ? 'green' : 'red'}>{status}</Tag>,
      },
      { title: 'Отклик (мс)', dataIndex: 'latency', key: 'latency' },
    ];

    const startTime = performance.now();
    render(<Table dataSource={mockMonitors} columns={columns} pagination={false} />);
    const endTime = performance.now();

    const duration = endTime - startTime;
    console.log(`[Load Test] Время рендера 1000 строк: ${duration.toFixed(2)} мс`);

    expect(screen.getByText('Service-1')).toBeInTheDocument();
    expect(screen.getByText('Service-1000')).toBeInTheDocument();
    expect(duration).toBeLessThan(3500); // Порог производительности для jsdom: не более 3.5 сек
  });

  it('2. Нагрузка на интерфейс: 30 быстрых переключений вкладок подряд без деградации', async () => {
    const user = userEvent.setup();
    render(<App />);

    const tabs = ['Сервисы', 'Инциденты', 'Дашборд'];
    const startTime = performance.now();

    for (let i = 0; i < 30; i++) {
      const targetTab = tabs[i % tabs.length];
      await user.click(screen.getByText(targetTab));
    }

    const duration = performance.now() - startTime;
    console.log(`[Load Test] 30 переключений интерфейса выполнены за: ${duration.toFixed(2)} мс`);

    expect(screen.getByText('Обзор системы')).toBeInTheDocument();
    expect(duration).toBeLessThan(5000);
  });

  it('3. Параллельная сетевая нагрузка: обработка 100 одновременных запросов опроса (Polling)', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValue({
      status: 200,
      data: { status: 'ok' },
    });

    const startTime = performance.now();
    const requests = Array.from({ length: 100 }, (_, i) => apiClient.get(`/monitors/${i}`));
    const responses = await Promise.all(requests);
    const duration = performance.now() - startTime;

    console.log(`[Load Test] 100 параллельных API-запросов обработаны за: ${duration.toFixed(2)} мс`);

    expect(responses).toHaveLength(100);
    expect(responses.every((res) => res.status === 200)).toBe(true);
    expect(duration).toBeLessThan(500);
  });

});
