# 📚 Beneficent — Book & Article Marketplace

<p align="center">
  <strong>A Digital Marketplace for Books, Articles, and Knowledge Sharing</strong>
  <br />
  Discover. Create. Publish. Sell. Read.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Backend-Django-092E20?style=for-the-badge&logo=django&logoColor=white" alt="Django" />
  <img src="https://img.shields.io/badge/API-Django_REST_Framework-red?style=for-the-badge&logo=django&logoColor=white" alt="DRF" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p align="center">
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-technology-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a>
</p>

---

## 🌟 Overview

## 🌟 Overview

**Beneficent** is a digital marketplace where authors and content creators can publish and sell their books and articles, while readers can discover, purchase, and access digital content in one place.

The platform also provides tools for managing creator profiles, purchases, and financial transactions, creating a convenient environment for both creators and readers. platform also incorporates a wallet-oriented financial structure to support creator earnings and track financial transactions.

### 🎯 Project Vision

To build an accessible digital marketplace that encourages knowledge sharing, supports independent creators, and makes valuable written content easier to discover and purchase.

### 💡 The Problem We Address

Digital content creators often face challenges when trying to distribute and monetize their work. Readers, meanwhile, may struggle to discover useful content and access it through a convenient purchasing experience.

Beneficent aims to address these challenges by providing a centralized digital marketplace where publishing, content discovery, purchasing, and creator earnings are brought together.

---

## ✨ Features

Beneficent is organized around three primary areas of functionality.

### 👤 User & Account Management

- User registration and authentication.
- User profile management.
- Personal information and profile customization.
- Creator profile information.
- Payout method and payout details management.

### 📖 Content Marketplace

- Browse available books and articles.
- Discover published digital content.
- View content details and descriptions.
- Separate support for books and articles.
- Book-specific information management.
- Article-specific information management.
- Creator content management.
- Content purchasing functionality.
- Access to purchased content.

### 💰 Wallet & Financial Management

The platform incorporates a structured financial model designed to manage creator earnings and platform transactions.

Its financial domain includes:

- Individual user wallets.
- Wallet transaction records.
- Platform wallet management.
- Platform transaction records.
- Tracking financial activities.
- Separation between user balances and platform financial records.

### 🛠️ Platform Management

The backend provides the foundation for managing users, profiles, content, purchases, and financial records through structured application models and REST APIs.

---

## 🏗️ System Architecture

Beneficent follows a decoupled client-server architecture, separating the frontend application from the backend services.

This separation allows each layer to evolve independently while communicating through RESTful APIs.

```mermaid
flowchart TD
    A["Users"] --> B["React Frontend"]
    B --> C["REST API"]
    C --> D["Django Backend"]
    D --> E["Authentication & Authorization"]
    D --> F["Business Logic"]
    D --> G["Content Management"]
    D --> H["Purchase Management"]
    D --> I["Wallet Management"]
    E --> J[("PostgreSQL Database")]
    F --> J
    G --> J
    H --> J
    I --> J
```

### Architecture Components

| Component | Responsibility |
|---|---|
| Frontend | User interface and client-side interactions |
| REST API | Communication between frontend and backend |
| Django Backend | Application logic and business operations |
| PostgreSQL | Persistent application data storage |
| Supabase | Managed PostgreSQL database hosting |
| Vercel | Application deployment and hosting |

### Application Workflow

1. Users interact with the platform through the React frontend.
2. The frontend communicates with the backend through HTTP requests.
3. Django processes requests and applies application business rules.
4. The backend reads and updates the PostgreSQL database.
5. API responses are returned to the frontend.
6. The frontend updates the interface based on the received data.

---

## 🧰 Technology Stack

The project uses a modern technology stack selected to support maintainability, scalability, and separation of concerns.

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based user interface development |
| Vite | Frontend development server and build tooling |
| JavaScript | Application programming language |
| CSS | Interface styling |

### Backend

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| Django | Backend web framework |
| Django REST Framework | REST API development |
| dj-database-url | Database URL configuration |

### Database & Infrastructure

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database |
| Supabase | Managed PostgreSQL hosting |
| Docker | Local database development environment |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control and source code management |

---

## 🗄️ Database Design

Beneficent uses PostgreSQL as its primary relational database.

The database is designed around the platform's main business domains.

### Core Data Domains

| Domain | Description |
|---|---|
| Users | User accounts and authentication information |
| Profiles | User and creator profile information |
| Content | Published books and articles |
| Book Details | Information specific to books |
| Article Details | Information specific to articles |
| Purchases | Records of content purchases |
| Wallets | Individual user wallet balances |
| Wallet Transactions | Records of wallet activities |
| Platform Wallet | Platform-level financial balance |
| Platform Transactions | Platform financial transaction records |

### Financial Data Structure

The financial architecture separates individual wallet activity from platform-level financial activity.

```mermaid
flowchart TD
    A["Financial Management"] --> B["User Wallets"]
    A --> C["Platform Wallet"]
    B --> D["Wallet Transactions"]
    C --> E["Platform Transactions"]
    D --> F["Financial Records"]
    E --> F
```

This separation provides a foundation for tracking financial operations and maintaining clearer financial records.

---

## 📁 Project Structure

The project follows a separated frontend/backend structure.

```text
beneficent-book-and-article/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── core/
│   ├── plateform_backend/
│   ├── api/
│   ├── manage.py
│   └── requirements.txt
│
└── README.md
```

*Note: This is a conceptual overview of the project organization. Actual directory names and files may differ between repository versions.*

---

## 🚀 Getting Started

Follow these instructions to set up the project in your local development environment.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- [Python](https://www.python.org/)
- PostgreSQL or access to a Supabase PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd beneficent-book-and-article
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory.

Example:

```env
DJANGO_SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_URL=your-postgresql-connection-url
```

**Important:**

- Never commit `.env` files or database credentials to GitHub.
- Use a strong, unique Django secret key.
- Set `DEBUG=False` in production.
- Configure `ALLOWED_HOSTS` according to your deployment domain.
- URL-encode special characters in database credentials when necessary.

### 4. Database Migrations

Run:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

### 5. Start the Backend Server

```bash
python manage.py runserver
```

The local backend will be available at:

```text
http://127.0.0.1:8000/
```

### 6. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173/
```

---

## 🔐 Security & Configuration

Security and proper configuration are important aspects of the application.

The project uses environment-based configuration to keep sensitive information outside the source code.

Important configuration values include:

| Variable | Description |
|---|---|
| `DJANGO_SECRET_KEY` | Django application secret key |
| `DEBUG` | Enables or disables debug mode |
| `ALLOWED_HOSTS` | Permitted backend hostnames |
| `DATABASE_URL` | PostgreSQL connection URL |

Frontend API configuration should also use an environment variable rather than hardcoded production or local URLs.

For example:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Use the appropriate backend URL when deploying the frontend.

---

## ☁️ Deployment

The production architecture uses separate hosting for the frontend and backend, with Supabase providing managed PostgreSQL database hosting.

### Deployment Components

| Service | Role |
|---|---|
| Vercel | Frontend hosting |
| Vercel | Django backend hosting |
| Supabase | PostgreSQL database hosting |

### Production Links

- **Frontend:** [Beneficent — Live Application](https://beneficent-book-and-article-v2-kk6e3obyv.vercel.app/)
- **Backend:** [Beneficent — Backend](https://plateform-backend-five.vercel.app/)

*The backend root URL is not necessarily a user-facing page; API endpoints are accessed through their configured routes.*

---

## 🧪 Testing

Testing is an important part of ensuring application reliability.

Areas to validate include:

- User registration and authentication.
- Profile creation and updates.
- Content creation and management.
- Book and article information.
- Purchase processing.
- Wallet balance calculations.
- Financial transaction records.
- Frontend/backend API communication.
- Database connectivity.

---

## 🔮 Future Improvements

Potential areas for further development include:

- Advanced content search and filtering.
- Personalized content recommendations.
- Enhanced creator analytics and sales reports.
- Advanced wallet and financial reporting.
- More comprehensive payment and payout integrations.
- Improved content discovery and categorization.
- Automated testing and CI/CD workflows.
- Performance optimization and caching.
- Enhanced administrative dashboards.

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test your implementation.
5. Submit a Pull Request with a clear description.

---

## 👨‍💻 Author

**Project:** Beneficent — Book & Article Marketplace

**Developer:** Ayham Al-Ayari

**GitHub:** [Your GitHub Profile](YOUR_GITHUB_PROFILE_URL)

---

## 📄 License

No open-source license has been specified yet.

A license should be selected before distributing or accepting external reuse of the project.

---

<p align="center">
  <strong>Beneficent</strong>
  <br />
  Making Knowledge Accessible. Empowering Content Creators.
  <br /><br />
  <em>Discover knowledge. Share ideas. Create value.</em>
</p>