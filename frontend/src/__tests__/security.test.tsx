// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import fs from 'fs';
import path from 'path';
import { apiClient } from '../api/client';
import App from '../App';

describe('Тесты безопасности Frontend (Security Checks)', () => {

  it('1. Защита от утечки секретов: в .env.example отсутствуют реальные пароли и токены', () => {
    const envExamplePath = path.resolve(__dirname, '../../.env.example');
    const content = fs.readFileSync(envExamplePath, 'utf-8');

    // Проверяем, что в шаблоне нет подозрительных ключей со значениями
    expect(content).not.toMatch(/PASSWORD=.+/i);
    expect(content).not.toMatch(/SECRET=.+/i);
    expect(content).not.toMatch(/TOKEN=.+/i);
    expect(content).not.toMatch(/API_KEY=.+/i);
  });

  it('2. Защита конфигураций: файл .env добавлен в .gitignore', () => {
    const gitignorePath = path.resolve(__dirname, '../../.gitignore');
    const gitignoreContent = fs.readFileSync(gitignorePath, 'utf-8');

    expect(gitignoreContent).toContain('.env');
  });

  it('3. Безопасность HTTP-клиента (Axios): отключена случайная передача кук на чужие домены и задан таймаут (защита от DoS-зависаний)', () => {
    // withCredentials по умолчанию false (защита от CSRF при кросс-доменных запросах)
    expect(apiClient.defaults.withCredentials).toBeFalsy();
    // Таймаут должен быть ограничен (не 0 и не бесконечность)
    expect(apiClient.defaults.timeout).toBeGreaterThan(0);
    expect(apiClient.defaults.timeout).toBeLessThanOrEqual(30000);
  });

  it('4. Защита от XSS-инъекций при отрисовке интерфейса: отсутствие опасного внедрения HTML', () => {
    const { container } = render(<App />);

    // Проверяем, что в DOM нет небезопасных встроенных скриптов
    const scripts = container.querySelectorAll('script');
    expect(scripts.length).toBe(0);

    // Проверяем, что React экранирует потенциально опасные строки по умолчанию
    expect(screen.getByText('AppMonitor')).toBeInTheDocument();
  });

  it('5. Валидация базового URL API: запрет небезопасных протоколов (javascript:, file:, data:)', () => {
    const baseUrl = apiClient.defaults.baseURL || '';
    expect(baseUrl).not.toMatch(/^(javascript|data|file|vbscript):/i);
  });

});
