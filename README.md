# Web App Monitor — Система мониторинга веб-приложений

Веб-приложение для отслеживания доступности и состояния веб-сервисов.
* **Frontend (/frontend):** React, TypeScript, Vite, Ant Design, TanStack Query, Axios.
* **Backend (/backend):** Python, FastAPI, Uvicorn.

---

## Инструкция по сборке и запуску на чистой системе (Windows 10 / 11)

### Способ 1. Рекомендуемый запуск в один клик через Docker

#### Шаг 1. Установка необходимых программ на пустую Windows
Откройте терминал **PowerShell** (от имени администратора) и выполните установку **Git** и **Docker Desktop**:
``powershell
winget install Git.Git Docker.DockerDesktop
``
1. После завершения установки **перезагрузите компьютер** (требуется для активации WSL2 / виртуализации Docker).
2. Запустите установленный **Docker Desktop** с рабочего стола и дождитесь, пока в левом нижнем углу окна загорится зеленый статус **Engine running**.

#### Шаг 2. Клонирование репозитория
Откройте PowerShell в любой удобной папке и выполните:
``powershell
git clone https://github.com
cd web-app-monitor1
``

#### Шаг 3. Сборка и запуск контейнеров
Выполните в корне проекта (web-app-monitor1):
``powershell
docker compose up --build -d
``

#### Шаг 4. Проверка работы системы
Откройте браузер и перейдите по адресам:
* **Веб-интерфейс (Frontend):** http://localhost:5173
* **API и проверка здоровья (Backend):** http://localhost:8000/health (ожидаемый ответ: {"status": "ok"})
* **Документация API (Swagger):** http://localhost:8000/docs

**Остановка проекта:**
``powershell
docker compose down
``

---

### Способ 2. Локальная сборка без Docker (для разработки и автотестов)

#### Шаг 1. Установка Python и Node.js на чистую Windows
``powershell
winget install Git.Git Python.Python.3.12 OpenJS.NodeJS.LTS
``
*(После установки перезапустите окно PowerShell).*

#### Шаг 2. Запуск Backend (Терминал №1)
``powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
``

#### Шаг 3. Сборка, тестирование и запуск Frontend (Терминал №2)
``powershell
cd frontend
npm install
copy .env.example .env

# Запуск автотестов (развертывание, безопасность, функциональные, нагрузочные)
npm test

# Сборка production-версии
npm run build

# Запуск локального сервера разработки
npm run dev
``
Интерфейс откроется по адресу http://localhost:5173.
