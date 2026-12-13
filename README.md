# 📦 Інтелектуальна веб-орієнтована система управління запасами підприємства з використанням машинного навчання

[![.NET 9](https://img.shields.io/badge/.NET-9.0-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Python 3.12](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.165-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15%2F16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker Compose](https://img.shields.io/badge/Docker_Compose-Supported-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![CI Tests](https://img.shields.io/badge/Automated_Tests-110_Passing-brightgreen?logo=githubactions&logoColor=white)](https://github.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Повнофункціональна інтелектуальна веб-орієнтована система автоматизації складської логістики, мультискладського обліку, управління закупівлями та підтримки прийняття рішень (DSS). Програмний комплекс поєднує транзакційне ядро на **ASP.NET Core 9 (Clean Architecture + CQRS)**, реактивний клієнтський інтерфейс на **React 19 / TypeScript / Material UI 7**, автономний ML-мікросервіс на **Python (FastAPI / LightGBM / Prophet)** із факторною пояснюваністю **TreeSHAP**, симулятором **What-If** та діалоговим **AI-Копілотом**.

---

## 📑 Зміст

1. [Архітектура системи](#-архітектура-системи)
2. [Ключові функціональні можливості](#-ключові-функціональні-можливості)
3. [Технологічний стек](#-технологічний-стек)
4. [Структура репозиторію](#-структура-репозиторію)
5. [Швидкий запуск (Docker Compose)](#-швидкий-запуск-docker-compose)
6. [Локальне розгортання для розробки](#-локальне-розгортання-для-розробки)
7. [DevOps, автоматизація та бекапи](#-devops-автоматизація-та-бекапи)
8. [Тестування та якість коду](#-тестування-та-якість-коду)
9. [Автентифікація та облікові записи](#-автентифікація-та-облікові-записи)
10. [API Документація (Swagger)](#-api-документація-swagger)

---

## 🏛 Архітектура системи

Система побудована за принципами **Clean Architecture**, **CQRS** (через MediatR) та мікросервісної ізоляції обчислювального ML-контуру:

```mermaid
flowchart TB
    subgraph ClientLayer["Клієнтський шар (Presentation)"]
        SPA["React 19 + TypeScript + Vite SPA\n(Material UI 7, Recharts, Chart.js, SignalR, i18n, Dark/Light Theme)"]
        Nginx["Продакшн Nginx Reverse Proxy\n(Security Headers, Gzip, SPA Routing)"]
    end

    subgraph BackendLayer["Транзакційний шар (.NET 9 Web API)"]
        API["ASP.NET Core 9 Web API\n(14 REST-контролерів, Rate Limiting, JWT Auth, Swagger)"]
        CQRS["Application Core\n(MediatR CQRS, Бізнес-логіка, Аудит)"]
        Infra["Infrastructure Layer\n(EF Core 9, Npgsql, SignalR Hub, Telegram Alerting)"]
    end

    subgraph MLLayer["Аналітичний шар (ML & DSS Microservice)"]
        FastAPI["FastAPI Inference Engine (:8000)\n(Pydantic v2, OpenAPI /docs)"]
        Forecast["Ансамбль прогнозування попиту\n(LightGBM, Prophet, Holt-Winters, Ridge + TreeSHAP, What-If)"]
        DSS["Логістичні алгоритми\n(Safety Stock, ROP, Wilson EOQ, ABC-XYZ Pareto)"]
        Copilot["Warehouse AI Copilot\n(Explainable XAI, Natural Language Queries, Action Hints)"]
    end

    subgraph DataLayer["Шар збереження даних (Database)"]
        Postgres[(PostgreSQL 15/16\nTransactions, Multi-Warehouse, Audits, Users)]
    end

    SPA -->|HTTP / REST + WebSocket SignalR| API
    SPA -.->|Статичний хостинг| Nginx
    API --> CQRS
    CQRS --> Infra
    Infra -->|Npgsql / EF Core| Postgres
    API -->|HTTP REST| FastAPI
    FastAPI --> Forecast
    FastAPI --> DSS
    FastAPI --> Copilot
```

---

## 🚀 Ключові функціональні можливості

### 1. Складський облік та управління номенклатурою
* **Каталог товарів (`Склад`):** облік за артикулами (SKU), назвами, категоріями, закупівельними й відпускними цінами, поточними залишками та незнижуваним мінімумом (`MinStock`).
* **Рух товарів та історія:** фіксація операцій приходу, відпуску/видатку (із прив'язкою до контрагента), списання та перегляд повної історії транзакцій.
* **Генерація штрихкодів і QR-етикеток:** лінійні штрихкоди **Code 128** (`JsBarcode`) та двовимірні **QR-коди**, пакетний друк PDF-етикеток (jsPDF), підтримка USB/Bluetooth сканерів.
* **Імпорт / Експорт та медіа:** завантаження зображень товарів, експорт/імпорт каталогу у форматах **Excel (.xlsx)** та **CSV**.

### 2. Мультискладський облік, замовлення на закупівлю та інвентаризація
* **Мультискладський облік:** управління мережею складів, пряме та дельта-коригування залишків по складах, двоетапні міжскладські переміщення зі статусом товару **«У дорозі» (`In-Transit`)**, підтвердженням приймання або скасуванням із поверненням залишку.
* **Замовлення на закупівлю (PO):** повний життєвий цикл замовлень постачальникам (*Чернетка → На погодженні → Затверджено → Частково/Повністю прийнято*), контроль бюджету закупівель та автоматичне поповнення залишків при прийманні.
* **Інвентаризація:** формування ревізійної відомості по складу, внесення фактичних залишків (включно з масовим підтвердженням), автоматичний розрахунок надлишків і нестач, формування коригувальних проводок та експорт актів у **CSV / PDF**.
* **Звіти та ОСВ:** оцінка вартості запасів за категоріями та оборотно-сальдова відомість (ОСВ) за вибраний період з експортом у **CSV, XLSX та PDF**.

### 3. Оптимізація запасів — «Радар закупівель» (Procurement Radar)
* **Динамічний страховий запас ($SS$):**
  $$SS = Z \times \sqrt{L \cdot \sigma_D^2 + D_{avg}^2 \cdot \sigma_L^2}$$
  де $Z$ — квантиль рівня сервісу (за замовчуванням $1.65$ для 95%), $L$ — термін поставки, $\sigma_D$ та $\sigma_L$ — стандартні відхилення попиту й поставки.
* **Точка перезамовлення ($ROP$):**
  $$ROP = (D_{daily} \times L) + SS$$
* **Економічний розмір замовлення (формула Уілсона, $EOQ$):**
  $$EOQ = \sqrt{\frac{2 \cdot D \cdot S}{H}}$$
* **Аудит дефіциту за 4 статусами:** 🔴 **ТЕРМІНОВО**, 🟠 **КРИТИЧНО**, 🟡 **УВАГА (нижче ROP)**, 🟢 **НОРМА** + експорт у Excel.

### 4. Портфельний аналіз асортименту (Матриця 3×3 ABC-XYZ)
* Класифікація позицій за часткою виручки (**A / B / C** за Парето 80/15/5) та коефіцієнтом варіації попиту (**X / Y / Z**).
* Автоматичний підбір стратегії поповнення для кожної з 9 комірок матриці (`AX`–`CZ`).

### 5. Машинне навчання, TreeSHAP та What-If симуляція
* **Прогнозування попиту:** підтримка моделей **Prophet**, **LightGBM**, **Holt-Winters**, **Ridge Regression** та двоступеневого **гібридного ансамблю (`Holt-Winters + LightGBM Residual Booster`)** на горизонт 14 або 30 днів із побудовою **95% довірчого інтервалу** та розрахунком метрик `MAE`, `RMSE`, `MAPE`, `R²`.
* **Explainable AI (TreeSHAP):** факторна декомпозиція прогнозу на основі `pred_contrib=True` у LightGBM із текстовим поясненням позитивних і негативних драйверів попиту.
* **Симулятор What-If (`POST /api/forecast/what-if`):** інтерактивне моделювання зміни ціни, промо-акцій та маркетингового бусту з перерахунком рекомендованого обсягу закупівлі.

### 6. Діалоговий AI-Копілот складу (Warehouse Copilot)
* Природно-мовний інтерфейс (українською та англійською) із розпізнаванням SKU, категорій і постачальників, поясненням логіки `SS / ROP / EOQ` та `TreeSHAP`, генерацією аналітичних зведень і швидким переходом до створення замовлень.

### 7. Система сповіщень у реальному часі, безпека та персоналізація
* **Багаторівневі сповіщення:** трансляція подій через **SignalR (`/hubs/inventory`)**, центр сповіщень `NotificationCenter` (фільтри *Усі / Непрочитані / Низький залишок*, звуковий сигнал, Browser Push API), ендпоінт `GET /api/notifications/active-alerts` та інтеграція з **Telegram Bot API** (`TelegramAlertService` із маскуванням токена).
* **Безпека та аудит:** JWT-автентифікація, рольовий доступ **RBAC** (`Admin`, `Manager`, `User`), **Rate Limiting** (`auth-policy` до 10 запитів/хв, `api-policy` до 150 запитів/хв), повний **Журнал аудиту** (`AuditLogsController`) з експортом CSV та Nginx Security Headers.
* **Інтернаціоналізація та теми:** миттєве перемикання мови **Українська (`UA`) / Англійська (`EN`)** та світлої/темної теми (**Light / Dark Mode**, гаряча клавіша **`Alt+T`**) зі збереженням у `localStorage`.

---

## 🛠 Технологічний стек

| Шар | Технології та бібліотеки |
| :--- | :--- |
| **Backend API** | C#, .NET 9.0 SDK, ASP.NET Core Web API, MediatR 14.0 (CQRS), SignalR, Swashbuckle (Swagger), CsvHelper |
| **Data Access** | Entity Framework Core 9.0, Npgsql (PostgreSQL Provider), Identity, EF Core InMemory (тести) |
| **Frontend** | React 19.2, TypeScript 5.9, Vite 7.2, Material UI 7.3, Chart.js 4.5, Recharts 3.6, Axios, `@microsoft/signalr` |
| **ML & Data Science** | Python 3.11/3.12, FastAPI, Uvicorn, Pydantic v2, LightGBM, Prophet, scikit-learn, statsmodels, NumPy, Pandas |
| **Штрихкоди та експорт** | JsBarcode (Code128), QRCode, jsPDF, jspdf-autotable, xlsx, file-saver |
| **База даних** | PostgreSQL 15/16 Alpine |
| **DevOps та CI/CD** | Docker, Docker Compose, Nginx Alpine, GitHub Actions (`.github/workflows/ci.yml`), PowerShell / Bash скрипти |
| **Тестування** | xUnit (.NET 9), pytest / unittest (Python), Vite / TypeScript typecheck |

---

## 📂 Структура репозиторію

```text
InventorySystem/
├── .github/workflows/ci.yml       # CI/CD пайплайн (Backend, Frontend, ML Service, Docker)
├── backups/                       # Каталог резервних копій PostgreSQL (.sql)
├── frontend/                      # React 19 + TypeScript веб-застосунок
│   ├── src/
│   │   ├── api/                   # Клієнти взаємодії з .NET API (Axios)
│   │   ├── components/            # UI-компоненти (Dashboard, ProductList, ProcurementIntelligence, WarehouseCopilot, NotificationCenter тощо)
│   │   ├── context/               # Контексти (LanguageContext, ThemeContext, SignalRContext)
│   │   ├── i18n/                  # Словники локалізації (UA, EN)
│   │   ├── types/                 # TypeScript-інтерфейси та типи
│   │   └── utils/                 # Утиліти експорту PDF/XLSX та друку штрихкодів
│   ├── nginx.conf                 # Продакшн конфігурація Nginx
│   └── package.json
├── ml-service/                    # Мікросервіс машинного навчання та аналітики (FastAPI)
│   ├── data/                      # Реальний датасет UCI Online Retail (uci_online_retail_real.json)
│   ├── models/schemas.py          # Pydantic-схеми запитів і відповідей
│   ├── services/                  # forecasting_service, procurement_service, abc_xyz_service, copilot_service, dataset_service
│   ├── tests/                     # 57 автоматизованих тестів (pytest / unittest)
│   ├── Dockerfile
│   ├── main.py                    # Точка входу FastAPI
│   └── requirements.txt
├── scripts/                       # DevOps-скрипти автоматизації (devops.ps1, backup-db, restore-db)
├── src/                           # Backend на .NET 9 (Clean Architecture)
│   ├── Inventory.API/             # 14 REST-контролерів, SignalR Hubs, TelegramAlertService, Program.cs
│   ├── Inventory.Application/     # CQRS-команди, запити, DTO, інтерфейси
│   ├── Inventory.Domain/          # Доменні сутності та перелічення
│   ├── Inventory.Infrastructure/  # ApplicationDbContext (EF Core + PostgreSQL), HTTP-клієнти ML
│   └── Inventory.Tests/           # 53 автоматизовані юніт- та інтеграційні тести (xUnit)
├── docker-compose.yml             # Конфігурація для розробки (Hot Reload)
├── docker-compose.prod.yml        # Продакшн стек контейнерів
└── .env.example                   # Зразок змінних оточення
```

---

## ⚡ Швидкий запуск (Docker Compose)

Найпростіший спосіб підняти повну інфраструктуру проєкту з усіма 4 контейнерами:

### Крок 1. Клонуйте репозиторій та підготуйте `.env`
```bash
git clone https://git.ztu.edu.ua/knm251_mdv/masters_degree_diploma.git
cd masters_degree_diploma
copy .env.example .env
```

### Крок 2. Запустіть сервіси
```powershell
.\scripts\devops.ps1 dev
# або напряму:
docker compose up -d --build
```

### Крок 3. Доступ до компонентів системи
* 🌐 **Веб-додаток (Frontend):** [http://localhost](http://localhost) (або [http://localhost:5173](http://localhost:5173))
* 📘 **Swagger .NET Web API:** [http://localhost:8080/swagger](http://localhost:8080/swagger)
* 🧠 **FastAPI ML Service Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)
* 🐘 **PostgreSQL:** `localhost:5432` (`DB: inventory_db, User: postgres, Password: password`)

---

## 💻 Локальне розгортання для розробки

### 1. База даних PostgreSQL
```bash
docker run --name inventory-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=inventory_db -p 5432:5432 -d postgres:15-alpine
```

### 2. Backend API (.NET 9)
```bash
cd src/Inventory.API
dotnet restore
dotnet run --launch-profile http
```
*(API запускається на `http://localhost:8080`)*

### 3. ML Service (Python)
```bash
cd ml-service
python -m venv .venv
# Windows PowerShell: .venv\Scripts\activate
# Git Bash: source .venv/Scripts/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
*(ML-сервіс запускається на `http://localhost:8000`)*

### 4. Frontend (React 19)
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```
*(Веб-інтерфейс відкриється на `http://localhost:5173`)*

---

## 🛠 DevOps, автоматизація та бекапи

У проєкті реалізовано централізований скрипт керування [scripts/devops.ps1](scripts/devops.ps1):

| Команда | Опис дії |
| :--- | :--- |
| `.\scripts\devops.ps1 dev` | Запуск середовища розробки з Hot Reload для бекенду, фронтенду та ML |
| `.\scripts\devops.ps1 prod` | Збірка та запуск оптимізованого продакшн-середовища |
| `.\scripts\devops.ps1 down` | Коректна зупинка всіх активних контейнерів |
| `.\scripts\devops.ps1 status` | Моніторинг контейнерів та опитування healthcheck-ендпоінтів |
| `.\scripts\devops.ps1 test` | Послідовний запуск тестів .NET, тестів ML та збірки фронтенду |
| `.\scripts\devops.ps1 backup` | Створення резервної копії БД PostgreSQL із міткою часу у папку `backups/` |
| `.\scripts\devops.ps1 restore` | Відновлення БД з останнього або обраного дампа |
| `.\scripts\devops.ps1 logs` | Перегляд потокових логів контейнерів у реальному часі |

---

## 🧪 Тестування та якість коду

У репозиторії реалізовано комплексне автоматизоване тестування (**110 тестів пройдено успішно**):

### 1. Серверне ядро (.NET 9 / xUnit / EF Core InMemory) — **53 тести**
Перевіряють 10 тестових наборів (`AuditLogTests`, `CopilotTests`, `CqrsAndBusinessLogicTests`, `InventoryAuditTests`, `NotificationAndAlertTests`, `ProcurementIntelligenceTests`, `PurchaseOrderTests`, `ReportTests`, `WarehouseTests`, базові тести):
* CQRS-обробники каталогу товарів та категорій, фільтрацію й пагінацію.
* Мультискладські переміщення `In-Transit`, коригування залишків і контроль дефіциту.
* Життєвий цикл замовлень на закупівлю (`PurchaseOrders`), інвентаризацію (`InventoryAudits`), оцінку вартості й ОСВ (`Reports`), аудит (`AuditLog`) та сповіщення Telegram / SignalR.

```bash
dotnet test InventorySystem.sln --configuration Release
```

### 2. ML-мікросервіс (Python / pytest / unittest) — **57 тестів**
Перевіряють 5 тестових модулів (`test_forecasting_service`, `test_procurement_service`, `test_abc_xyz_service`, `test_copilot_service`, `test_api_endpoints`):
* Формули $SS$, $ROP$, $EOQ$ та статуси критичності залишків.
* Сегментацію 3×3 `ABC-XYZ` за Парето й коефіцієнтом варіації.
* Моделі прогнозування (`Holt-Winters`, `Ridge`, `LightGBM`, `Prophet`, гібридний ансамбль), пояснюваність `TreeSHAP` та `What-If` симуляцію.
* Евристичний рушій AI-Копілота та всі REST-ендпоінти FastAPI.

```bash
cd ml-service
./.venv/Scripts/pytest.exe -v --disable-warnings
# або через стандартний unittest:
python -m unittest discover tests
```

---

## 🔑 Автентифікація та облікові записи

При першому запуску `Inventory.API` автоматично створює адміністратора та ролі доступу:

| Параметр | Значення за замовчуванням |
| :--- | :--- |
| **Логін** | `admin` |
| **Пароль** | `Admin123!` |
| **Роль** | `Admin` (повний доступ до розділів «Персонал», «Журнал аудиту» та налаштувань) |

> 🔒 *Для створення нових користувачів або зміни ролей використовуйте розділ «Персонал» у групі «Адміністрування».*

---

## 📚 API Документація (Swagger)

* **ASP.NET Core Web API:** [http://localhost:8080/swagger](http://localhost:8080/swagger) (авторизація через `Bearer <JWT_TOKEN>`).
* **FastAPI ML & Analytics Service:** [http://localhost:8000/docs](http://localhost:8000/docs) (ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)).
