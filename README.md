# CrashedQA: Autonomous Agent Swarm Orchestration

**The Intelligence-Driven QA Framework for High-Stakes Financial Deployments.**

CrashedQA is an AI-powered orchestration platform that replaces traditional testing suites with a **specialist agent swarm**. It autonomously identifies security vulnerabilities, performance bottlenecks, and logical regressions before they reach production.

## Key Features

- **Swarm Intelligence**: Uses Mistral AI to orchestrate a decentralized network of sub-agents that collaborate to solve complex risk scenarios.
- **Deep Security Probing**: Autonomous SQL injection detection using LLM-generated payloads tailored to your API spec.
- **Real-time Performance Signals**: Monitors **Query Execution Time**, **Hardware Saturation**, and **DB Specific Waits** under incremental load (100 to 5,000+ users).
- **Multi-Module Regression**: Isolates logical drift and rounding errors in legacy modules (`wallet.py`, `refund_engine.py`) using agent-led audits.
- **"Ask the Swarm" Chat**: A real-time AI consultant that provides specific, file-level remediation steps based on the latest audit evidence.
- **Deep Integration**: Automatic **Jira Ticket** creation and **Slack Alerting** built into the swarm's core orchestration.

## Tech Stack

- **Backend**: FastAPI (Python 3.10+), Mistral AI SDK, Pydantic
- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Lucide Icons
- **Intelligence**: Mistral-Small-Latest / Mistral-Large
- **Visualization**: Real-time Orchestration Trace & Intelligence Distribution Charts

## Getting Started

### 1. Prerequisites
- Node.js 18+ & pnpm
- Python 3.10+
- A Mistral AI API Key

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/your-repo/CrashedQA.git
cd CrashedQA

# Install Backend Dependencies
pip install -r requirements.txt

# Install Frontend Dependencies
cd web-ui
pnpm install
```

### 3. Configuration
Copy the `.env.example` to `.env` and add your Mistral API Key:
```bash
cp .env.example .env
```

### 4. Running the Platform
For the full experience, run the following three services:

- **Mock Server (Target)**: `python mock_server/app.py` (Runs on Port 8000)
- **API Server (Orchestrator)**: `python api_server.py` (Runs on Port 8080)
- **Dashboard (UI)**: `cd web-ui && pnpm dev` (Runs on Port 3000)

## Documentation
For a deep dive into the swarm orchestration and agent logic, see:
- [Architecture & Data Flow](ARCHITECTURE.md)
- [Problem Statement & Constraints](problem_statement.md)

## Hackathon Context
This project was built for the **Cave Hackathon** to demonstrate how autonomous AI agents can handle high-stakes financial compliance (PCI-DSS) and stress-testing for 5,000+ user launches.

---
**CrashedQA: Auditing the future, one agent at a time.**
