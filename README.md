<div align="center">

# Codex AI

**Multi-Agent AI Platform built with a Modular Microservices Architecture**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat&logo=redis&logoColor=white)](https://redis.io/)
[![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat&logo=langchain&logoColor=white)](https://www.langchain.com/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat&logo=amazonwebservices&logoColor=white)](https://aws.amazon.com/)

[View Repository](https://github.com/Bhawana8318/codex-AI) · [Report Bug](https://github.com/Bhawana8318/codex-AI/issues) · [Author](https://github.com/Bhawana8318)

</div>

---

## Overview

**Codex AI** is a full-stack SaaS-style AI platform designed around **multi-agent workflows** and **service-oriented backend engineering**. Instead of a monolithic backend, core domains—authentication, chat, AI agent orchestration, and billing/credits—are separated into independent, containerized microservices.

**Key Highlights:**
- **Service Separation:** Independent Node.js/Express services for Auth, Chat, Agent, and Billing.
- **Hybrid Identity & Caching:** Firebase token verification backed by MongoDB user records and Redis session caching.
- **Agent Orchestration:** Multi-step AI workflows built with **LangChain** and **LangGraph**.
- **Cloud-Ready Infrastructure:** Containerized with Docker and deployed on AWS.

---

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
