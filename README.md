# Codex AI — Multi-Agent AI Platform

**A SaaS-based AI platform exploring multi-agent workflows, backend microservices, and scalable application architecture.**

Codex AI is a full-stack project built around AI-powered workflows and modular backend services. It brings together authentication, chat, agent orchestration, and billing-related functionality in a service-oriented backend architecture.

The project focuses on integrating AI capabilities with practical backend engineering concepts, including service separation, data management, authentication, caching, and containerization.

---

## Architecture Overview

The backend is organized into independent services, each responsible for a specific domain.

```mermaid
flowchart TB
    A[Client / Frontend] --> B[Backend Services]

    B --> C[Auth Service]
    B --> D[Chat Service]
    B --> E[Agent Service]
    B --> F[Billing Service]

    C --> G[(MongoDB)]
    C --> H[(Redis)]

    D --> E
    E --> I[AI Agent Workflows]
    F --> J[Credit Management]
```

*Conceptual architecture. Exact communication paths and dependencies should be confirmed against the implementation.*

## Backend Services

| Service | Port | Responsibility |
|---|---:|---|
| Auth Service | 8001 | User authentication and account-related operations |
| Chat Service | 8002 | Chat functionality |
| Agent Service | 8003 | AI agent execution and orchestration |
| Billing Service | 8004 | Plans and credit-related operations |

## Technology Stack

| Technology | Application |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Persistent data storage |
| Redis | In-memory data and session-related operations |
| Firebase Authentication | Identity verification |
| LangChain | AI application development |
| LangGraph | Agent workflow orchestration |
| Docker | Containerization |
| AWS | Cloud deployment |

## Core Engineering Areas

### 1. Authentication and User Management
- Firebase token verification.
- User identification through backend authentication logic.
- MongoDB integration for user records.
- Redis integration for session-related data.

### 2. AI Agent Workflows
- AI application development using LangChain.
- Agent workflow orchestration using LangGraph.
- Integration of AI capabilities with backend services.

### 3. Chat and Backend Services
- Dedicated chat and agent services.
- Separation of application responsibilities.
- API-based backend development.

### 4. Billing and Credit Management
- Backend functionality for subscription plans.
- Credit-related operations.
- Dedicated billing service.

### 5. Infrastructure
- Docker-based service environments.
- Redis and MongoDB integration.
- AWS backend deployment experience.

---

## Project Structure

```text
codex-AI/
│
├── backend/
│   ├── auth/
│   ├── chat/
│   ├── agent/
│   ├── billing/
│   └── shared/
│
├── frontend/
│
├── .gitignore
└── README.md
```

*Illustrative logical structure; use the actual directory names from the repository.*

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB
- Redis
- Docker
- Firebase project credentials
- Required AI provider credentials

### Clone the repository

```bash
git clone https://github.com/Bhawana8318/codex-AI.git

cd codex-AI
```

### Configure environment variables

Create the required `.env` files in the relevant service directories.

Configuration may include:

- Database connection strings
- Redis connection URL
- Firebase credentials
- AI provider API keys
- Service ports and configuration

Never commit secrets, credentials, or `.env` files.

### Install dependencies

Navigate to each service containing a `package.json` and run:

```bash
npm install
```

### Run the backend

Navigate to the required service directory and execute its development script:

```bash
npm run dev
```

Repeat for the other services as required by the project configuration.

**Note:** Refer to the service-specific scripts and Docker configuration for exact startup instructions.

---

## Engineering Focus

This project provided practical exposure to:

- Designing modular backend systems.
- Working with microservices.
- Authentication and session-related backend logic.
- Integrating MongoDB and Redis.
- Developing AI-powered applications.
- Orchestrating agent workflows.
- Containerizing backend services.
- Deploying backend applications using AWS.

## Future Improvements

- Centralized logging and monitoring.
- Improved inter-service communication.
- Automated testing across services.
- API documentation and request examples.
- Better fault tolerance and error handling.
- Production-oriented deployment and observability.

---

## Author

**Bhawana Singh**

Backend Developer | AI Engineering Enthusiast

[GitHub](https://github.com/Bhawana8318) · [Codex AI Repository](https://github.com/Bhawana8318/codex-AI)

