# SmartShop

SmartShop is a lightweight, multi-vendor e-commerce platform built with Go and React. It separates the buying experience from store management, allowing customers to browse and purchase items while shop owners manage their own inventory. 

Instead of traditional payment gateways, SmartShop natively supports direct UPI QR code payments. Sellers configure their own UPI codes, and buyers scan them at checkout.

## Tech Stack

- **Backend**: Go, Fiber, GORM
- **Frontend**: React, TypeScript, Vite, TailwindCSS, Lucide React
- **Database**: PostgreSQL, Redis (for session/cache)
- **Deployment**: Docker, Docker Compose, Nginx

## Key Features

- **Multi-Vendor Architecture**: Isolated portals for Customers and Shop Owners.
- **Direct UPI Payments**: Bypasses traditional payment gateways by displaying seller-specific UPI QR codes at checkout.
- **Role-Based Access Control**: Strict route guarding and JWT authentication.
- **Inventory Management**: Real-time product tracking and dashboard for sellers.
- **Containerized**: Fully dockerized frontend and backend for easy local development and deployment.

## Getting Started

### Prerequisites
Make sure you have [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) installed on your machine.

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rohitgajbhiye2005/SmartShop.git
   cd SmartShop
   ```

2. **Configure Environment Variables**
   Copy the example `.env` file:
   ```bash
   cp .env.example .env
   ```
   You can modify `.env` if you want to change default database credentials or secrets.

3. **Spin up the containers**
   ```bash
   docker compose up -d --build
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080/api

## Project Structure

```text
SmartShop/
├── backend/                # Go/Fiber backend
│   ├── cmd/                # Entrypoint
│   ├── internal/           # Core application logic
│   │   ├── config/         # Environment configuration
│   │   ├── controllers/    # HTTP handlers
│   │   ├── middleware/     # Auth and role verification
│   │   ├── models/         # Database schemas
│   │   ├── routes/         # API routing
│   │   └── services/       # Business logic and DB interactions
├── frontend/               # React/Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application views (Home, Cart, Dashboard, etc.)
│   │   └── services/       # API integration
│   └── nginx.conf          # Custom Nginx config for frontend serving
├── docker-compose.yml      # Orchestrates Postgres, Redis, Backend, and Frontend
└── .env.example            # Template for environment variables
```

## Contributing
If you'd like to contribute, please fork the repository and open a pull request.

## License
MIT License
