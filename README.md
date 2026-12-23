<div align="center">

# Codex AI

**Multi-Agent AI Platform built with a Modular Microservices Architecture**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat&logo=redis&logoColor=white)](https://redis.io/)
[![Firebase](https://img.shields.io/badge/Firebase-DD2C00?style=flat&logo=firebase&logoColor=white)](https://firebase.google.com/)
[![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat&logo=langchain&logoColor=white)](https://www.langchain.com/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat&logo=amazonwebservices&logoColor=white)](https://aws.amazon.com/)

[View Repository](https://github.com/Bhawana8318/codex-AI) · [Report Bug](https://github.com/Bhawana8318/codex-AI/issues) · [Author](https://github.com/Bhawana8318)

</div>

---

## Overview

**Codex AI** is a full-stack, SaaS-style AI platform built around **multi-agent workflows** and **service-oriented backend engineering**. Authentication, chat, agent orchestration and billing are separated into independent services.

- **Service separation:** Node.js/Express services for Auth, Chat, Agent and Billing.
- **Identity and caching:** Firebase token verification, MongoDB user records and Redis session data.
- **Agent orchestration:** AI workflows built with LangChain and LangGraph.
- **Infrastructure:** Docker for containerization and AWS for backend deployment.

## Tech Stack

| Technology | Used for |
|---|---|
| [Node.js](https://nodejs.org/) | Backend runtime |
| [Express.js](https://expressjs.com/) | REST APIs |
| [MongoDB](https://www.mongodb.com/) | Persistent data storage |
| [Redis](https://redis.io/) | Caching and session data |
| [Firebase Authentication](https://firebase.google.com/products/auth) | Identity verification |
| [LangChain](https://www.langchain.com/) | AI application development |
| [LangGraph](https://www.langchain.com/langgraph) | Agent workflow orchestration |
| [Docker](https://www.docker.com/) | Containerization |
| [AWS](https://aws.amazon.com/) | Cloud deployment |

## System Architecture

```mermaid
flowchart TB
    Client[Client / Frontend] --> Auth[Auth Service :8001]
    Client --> Chat[Chat Service :8002]
    Client --> Billing[Billing Service :8004]

    Auth --> Mongo[(MongoDB)]
    Auth --> Redis[(Redis)]

    Chat --> Agent[Agent Service :8003]
    Agent --> LG[LangGraph / LangChain Workflows]

    Billing --> Credits[Plans & Credit Management]
```

## Backend Services

| Service | Port | Responsibility |
|---|---:|---|
| Auth | 8001 | User authentication and account operations |
| Chat | 8002 | Chat functionality |
| Agent | 8003 | AI agent execution and orchestration |
| Billing | 8004 | Plans and credit operations |

## Project Structure

```text
codex-AI/
├── backend/
│   ├── auth/
│   ├── chat/
│   ├── agent/
│   ├── billing/
│   └── shared/
├── frontend/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB and Redis
- Docker
- Firebase project credentials
- AI provider API key

### Installation

```bash
git clone https://github.com/Bhawana8318/codex-AI.git
cd codex-AI
```

Create a `.env` file in each service directory with its database URL, Redis URL, Firebase credentials, API keys and port. Never commit these files.

Then, in each service directory:

```bash
npm install
npm run dev
```

## Future Improvements

- Centralized logging and monitoring
- Automated tests across services
- API documentation with request examples
- Better inter-service communication and fault tolerance

## Author

**Bhawana Singh**, Backend Developer and AI Engineering Enthusiast

[GitHub](https://github.com/Bhawana8318)
