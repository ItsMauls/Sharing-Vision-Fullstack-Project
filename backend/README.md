# VISION Backend - Article Management API

## 📋 Project Overview
VISION Backend adalah REST API untuk manajemen artikel yang dibangun dengan Go, menggunakan arsitektur Clean Architecture dan Gin framework.

## 🏗️ Architecture
```
VISION Backend
├── Clean Architecture (Domain-Driven Design)
├── Gin Web Framework
├── MySQL Database
├── Goose Migration Tool
└── RESTful API Design
```

## 📁 Project Structure
```
backend/
├── cmd/app/                    # Application entry point
├── internal/
│   ├── domain/article/         # Business logic & entities
│   ├── adapter/
│   │   ├── http/article/       # HTTP handlers & routes
│   │   └── repo/mysql/         # Database repository
├── migrations/                 # Database migrations (Goose)
├── pkg/response/              # Common response utilities
├── .env                       # Environment configuration
└── Makefile                   # Build & deployment commands
```

## 🔧 Tech Stack
- **Language**: Go 1.21+
- **Web Framework**: Gin
- **Database**: MySQL
- **Migration**: Goose
- **Architecture**: Clean Architecture
- **API Style**: RESTful


### Technical Features
- ✅ Clean Architecture implementation
- ✅ Database migration with Goose
- ✅ Input validation
- ✅ Error handling
- ✅ Structured logging
- ✅ Environment configuration

## 📡 API Endpoints

### Article Operations
| Method | Endpoint | Description | Example |
|--------|----------|-------------|---------|
| POST | `/article` | Create new article | `POST /article` |
| GET | `/article/:id` | Get article by ID | `GET /article/123` |
| PUT | `/article/:id` | Update article | `PUT /article/123` |
| PATCH | `/article/:id` | Partial update | `PATCH /article/123` |
| DELETE | `/article/:id` | Delete article | `DELETE /article/123` |
| GET | `/articles` | List articles | `GET /articles?limit=10&offset=0` |

### Request/Response Examples

**Create Article:**
```json
POST /article
{
  "title": "My Article",
  "content": "Article content here...",
  "category": "Technology",
  "status": "publish"
}
```

**List Articles:**
```json
GET /articles?limit=10&offset=0
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "title": "My Article",
      "content": "Article content...",
      "category": "Technology",
      "status": "publish",
      "created_date": "2024-01-01T10:00:00Z",
      "updated_date": "2024-01-01T10:00:00Z"
    }
  ]
}
```

## 🗄️ Database Schema
```sql
CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    status VARCHAR(100) NOT NULL,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_status CHECK (LOWER(status) IN ('publish', 'draft', 'thrash'))
);
```

## ⚙️ Setup & Installation

### Prerequisites
- Go 1.21+
- MySQL 8.0+
- Git

### Quick Start
```bash
# 1. Clone repository
git clone <repository-url>
cd backend

# 2. Install dependencies
go mod tidy

# 3. Setup environment
cp .env.example .env
# Edit .env with your database credentials

# 4. Install Goose migration tool
make install-goose

# 5. Create database and run migrations
make create-db
make migrate-up

# 6. Run application
make run
```

### Available Make Commands
```bash
make run              # Run the application
make install-goose    # Install Goose migration tool
make create-db        # Create database
make migrate-up       # Run migrations
make migrate-down     # Rollback migrations
make migrate-status   # Check migration status
make setup           # Full setup (install + create-db + migrate)
make fmt             # Format code
make lint            # Run linter
```
